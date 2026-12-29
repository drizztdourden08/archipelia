/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { Audience } from './live.type';

const liveReceivers = (ctx: LobbyContext, lobby: Lobby, { capability, except, to }: Audience): string[] =>
  ctx.hub.connected(lobby.id).filter((memberId) => {
    const member = lobby.members.find((candidate) => candidate.id === memberId);
    if (memberId === except || (to !== undefined && memberId !== to)) return false;
    return member?.admission === 'approved' && member.protocol === PLAY_PROTOCOL_VERSION && (member.client?.capabilities.includes(capability) ?? false);
  });

export { liveReceivers };
