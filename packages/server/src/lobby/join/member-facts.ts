/* @layer core @kind logic */
import { hashToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Lobby, LobbyMember } from '@archipelia/model';
import type { JoinHello } from './join-lobby.type';

const memberFacts = (lobby: Lobby, { protocolVersion, buildCode, game, host }: JoinHello): Partial<LobbyMember> => ({
  protocol: protocolVersion,
  ...(buildCode === undefined ? {} : { buildCode }),
  ...(game ? { game } : {}),
  ...(host !== undefined && hashToken(host) === lobby.hostTokenHash ? { host: true as const } : {}),
});

export { memberFacts };
