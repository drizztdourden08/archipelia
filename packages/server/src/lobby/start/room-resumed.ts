/* @layer core @kind logic */
import type { Lobby, Session } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { ROOM_TTL_MS } from '../lobby.constants';
import { sendApproved } from '../member/send-approved';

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
  sendApproved(ctx.hub, resumed, { type: 'room.status', state: 'hosting', address: `${endpoint.host}:${endpoint.port}` });
};

export { roomResumed };
