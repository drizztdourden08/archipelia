/* @layer core @kind logic */
import type { Lobby, Session } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { ROOM_TTL_MS } from '../lobby.constants';
import { memberRoomHost } from './member-room-host';
import { startedFor } from './started-for';

const tellMembers = async (ctx: LobbyContext, lobby: Lobby, roomHost: string, port: number) => {
  for (const memberId of ctx.hub.connected(lobby.id)) {
    if (lobby.members.find((member) => member.id === memberId)?.admission !== 'approved') continue;
    const ref = { lobbyId: lobby.id, memberId };
    const host = memberRoomHost({ target: lobby.options.room, roomHost, publicHost: ctx.deps.publicHost, reachedHost: ctx.hub.reachedHost(ref) });
    ctx.hub.send(ref, { type: 'room.status', state: 'hosting', address: `${host}:${port}` });
    const started = await startedFor(ctx, lobby, memberId);
    if (started) ctx.hub.send(ref, started);
  }
};

const roomResumed = async (ctx: LobbyContext, lobby: Lobby, session: Session): Promise<void> => {
  const { endpoint } = session;
  if (!endpoint || lobby.phase !== 'hosting' || lobby.sessionId !== session.id || lobby.room?.state !== 'stopped') return;
  const resumed = await ctx.book.commit(lobby.id, (draft) => {
    if (!draft.room) return;
    draft.room.state = 'hosting';
    draft.room.host = endpoint.host;
    draft.room.port = endpoint.port;
    draft.closesAt = ctx.now() + ROOM_TTL_MS;
  });
  ctx.publish(resumed);
  await tellMembers(ctx, resumed, endpoint.host, endpoint.port);
};

export { roomResumed };
