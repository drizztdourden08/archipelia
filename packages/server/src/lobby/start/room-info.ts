/* @layer core @kind logic */
import type { LobbyStarted } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyRoom } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { localAddress } from './local-address';
import { memberRoomHost } from './member-room-host';

const roomInfo = async (ctx: LobbyContext, lobby: Lobby, room: LobbyRoom, memberId: string): Promise<LobbyStarted['room']> => {
  const password = room.passwordRef ? await ctx.deps.secrets.get(room.passwordRef) : null;
  const target = lobby.options.room;
  const local = localAddress(target, room);
  const reachedHost = ctx.hub.reachedHost({ lobbyId: lobby.id, memberId });
  const host = memberRoomHost({ target, roomHost: room.host, publicHost: ctx.deps.publicHost, reachedHost });
  return {
    address: `${host}:${room.port}`, host, port: room.port, tls: room.tls,
    ...(password ? { password } : {}), ...(room.roomUrl ? { roomUrl: room.roomUrl } : {}),
    ...(local ? { localAddress: local } : {}),
  };
};

export { roomInfo };
