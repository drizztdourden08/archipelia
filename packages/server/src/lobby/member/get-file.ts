/* @layer core @kind logic */
import type { FileGet, ServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { createError, DEFAULT_LIMITS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember, LobbyRoomFile } from '@archipelia/model';
import { zipEntries, zipEntryBytes } from '@archipelia/model/zip';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { NO_FILE } from './member.constants';

const chunksOf = function* (bytes: Uint8Array, base: { re?: number; fileId: string }): Generator<ServerMessage> {
  for (let offset = 0; offset < bytes.length; offset += DEFAULT_LIMITS.chunkBytes) {
    yield { type: 'file.chunk', ...base, offset, data: Buffer.from(bytes.subarray(offset, offset + DEFAULT_LIMITS.chunkBytes)).toString('base64') };
  }
};

const fileMessages = function* (bytes: Uint8Array, base: { re?: number; fileId: string }, sha256: string): Generator<ServerMessage> {
  yield* chunksOf(bytes, base);
  yield { type: 'file.done', ...base, sha256 };
};

const approvedOf = (lobby: Lobby, ref: MemberRef): LobbyMember | undefined =>
  lobby.members.find((candidate) => candidate.id === ref.memberId && candidate.admission === 'approved');

const roomFileOf = (lobby: Lobby, member: LobbyMember, fileId: string): LobbyRoomFile | undefined =>
  lobby.room?.files.find((file) => file.fileId === fileId && member.slots.some((slot) => slot.name === file.slot));

const readEntry = async (ctx: LobbyContext, lobby: Lobby, file: LobbyRoomFile) => {
  const zip = lobby.room ? await ctx.deps.runner.output.readBytes(`${lobby.sessionId}/output/${lobby.room.zip}`) : null;
  const entry = zip ? zipEntries(zip).find((candidate) => candidate.name === file.entry) : undefined;
  return zip && entry ? zipEntryBytes(zip, entry) : undefined;
};

const contentOf = async (ctx: LobbyContext, lobby: Lobby, member: LobbyMember, fileId: string) => {
  if (lobby.setup?.data?.sha256 === fileId) {
    const bytes = await ctx.deps.store.readFile(lobby.id, fileId);
    return bytes ? { bytes, sha256: fileId } : undefined;
  }
  const file = roomFileOf(lobby, member, fileId);
  const bytes = file ? await readEntry(ctx, lobby, file) : undefined;
  return file && bytes ? { bytes, sha256: file.sha256 } : undefined;
};

const getFile = async (ctx: LobbyContext, ref: MemberRef, message: FileGet): Promise<Iterable<ServerMessage>> => {
  const re = message.seq === undefined ? {} : { re: message.seq };
  const lobby = await ctx.book.get(ref.lobbyId);
  const member = lobby ? approvedOf(lobby, ref) : undefined;
  const content = lobby && member ? await contentOf(ctx, lobby, member, message.fileId) : undefined;
  if (!content) return [createError(NO_FILE, { welcomed: true, ...re })];
  return fileMessages(content.bytes, { fileId: message.fileId, ...re }, content.sha256);
};

export { getFile };
