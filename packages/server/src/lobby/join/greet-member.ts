/* @layer core @kind logic */
import { CLOSE_CODES, createError } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { LobbyLink, LobbyMessage, MemberRef } from '../lobby-service.type';
import { racerStarted } from '../race-rooms/racer-started';
import { startedFor } from '../start/started-for';
import { REPLACED, TAKEOVER_WAIT_MS } from './join.constants';

const roomStoppedFor = (lobby: Lobby, memberId: string) =>
  lobby.room?.state === 'stopped' && lobby.members.find((candidate) => candidate.id === memberId)?.admission === 'approved';

const greetMember = async (ctx: LobbyContext, ref: MemberRef, link: LobbyLink, opening: LobbyMessage[]) => {
  const previous = ctx.hub.attach(ref, link);
  if (previous && previous !== link) {
    await Promise.race([previous.drain?.(), new Promise((resolve) => setTimeout(resolve, TAKEOVER_WAIT_MS).unref())]);
    previous.send(createError(REPLACED, { welcomed: true }));
    previous.close(CLOSE_CODES.resumeReplaced);
  }
  for (const message of opening) link.send(message);
  const lobby = await ctx.book.get(ref.lobbyId);
  if (!lobby) return;
  ctx.publish(lobby);
  const started = (await startedFor(ctx, lobby, ref.memberId)) ?? (await racerStarted(ctx, lobby, ref.memberId));
  if (started) link.send(started);
  if (roomStoppedFor(lobby, ref.memberId)) link.send({ type: 'room.status', state: 'stopped' });
};

export { greetMember };
