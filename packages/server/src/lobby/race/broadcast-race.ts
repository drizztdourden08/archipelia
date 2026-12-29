/* @layer core @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { activeMember } from '../state/active-member';

const broadcastRace = (ctx: LobbyContext, lobby: Lobby, messages: PlayServerMessage[]): void => {
  for (const memberId of ctx.hub.connected(lobby.id)) {
    if (activeMember(lobby, memberId)?.protocol !== PLAY_PROTOCOL_VERSION) continue;
    for (const message of messages) ctx.hub.send({ lobbyId: lobby.id, memberId }, message);
  }
};

export { broadcastRace };
