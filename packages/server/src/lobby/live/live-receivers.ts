/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';

const liveReceivers = (ctx: LobbyContext, lobby: Lobby, from: string, capability: string): string[] =>
  ctx.hub.connected(lobby.id).filter((memberId) => {
    const member = lobby.members.find((candidate) => candidate.id === memberId);
    return memberId !== from && member?.admission === 'approved' && member.protocol === PLAY_PROTOCOL_VERSION && (member.client?.capabilities.includes(capability) ?? false);
  });

export { liveReceivers };
