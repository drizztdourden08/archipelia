/* @layer core @kind logic */
import type { FileGet, Hello, LobbyBrowseRequest, LobbyInfoRequest, LobbyOpen, PlayHello, SlotsSet, UploadBegin, UploadChunk } from '@drizztdourden08/archipelia-lobby-protocol';
import { markArrived } from '../checks/mark-arrived';
import { settleLobby } from '../checks/settle-lobby';
import { joinLobby } from '../join/join-lobby';
import type { LobbyContext } from '../lobby-context.type';
import type { LobbyLink, MemberRef } from '../lobby-service.type';
import { getFile } from '../member/get-file';
import { leaveLobby } from '../member/leave-lobby';
import { setReady } from '../member/set-ready';
import { setSlots } from '../member/set-slots';
import { settleAway } from '../seek/settle-away';
import { activeMember } from '../state/active-member';
import { handlePlay } from './handle-play';
import { lobbyBrowse } from './lobby-browse';
import { lobbyInfo } from './lobby-info';
import { lobbyOpen } from './lobby-open';
import type { PlayRequest } from './protocol.type';

const createLobbyProtocol = (ctx: LobbyContext) => {
  return {
    info: (request: LobbyInfoRequest) => lobbyInfo(ctx, request),
    browse: (request: LobbyBrowseRequest) => lobbyBrowse(ctx, request),
    open: (request: LobbyOpen, address: string) => lobbyOpen(ctx, request, address),
    active: async (ref: MemberRef) => activeMember(await ctx.book.get(ref.lobbyId), ref.memberId) !== undefined,
    join: (hello: Hello | PlayHello, link: LobbyLink) => joinLobby(ctx, hello, link),
    detach: (ref: MemberRef, link: LobbyLink) => {
      const dropped = ctx.hub.detach(ref, link);
      ctx.uploads.forgetLater(ref);
      ctx.live.forget(ref);
      void settleAway(ctx, ref.lobbyId, dropped).catch((error: unknown) => ctx.deps.log(`seek round fault: ${String(error)}`));
    },
    ready: (ref: MemberRef, ready: boolean) => setReady(ctx, ref, ready),
    leave: (ref: MemberRef) => leaveLobby(ctx, ref),
    slots: async (ref: MemberRef, message: SlotsSet) => {
      const replies = await setSlots(ctx, ref, message);
      void settleLobby(ctx, ref.lobbyId).catch(() => undefined);
      return replies;
    },
    uploadBegin: (ref: MemberRef, message: UploadBegin) => ctx.uploads.begin(ref, message),
    uploadChunk: (ref: MemberRef, message: UploadChunk) => ctx.uploads.chunk(ref, message),
    arrive: (lobbyId: string) => ctx.queue(`settle:${lobbyId}`, () => markArrived(ctx, lobbyId)),
    settle: (lobbyId: string) => settleLobby(ctx, lobbyId),
    file: (ref: MemberRef, message: FileGet) => getFile(ctx, ref, message),
    play: (ref: MemberRef, message: PlayRequest) => handlePlay(ctx, ref, message),
    clock: () => ctx.now(),
  };
};

export { createLobbyProtocol };
