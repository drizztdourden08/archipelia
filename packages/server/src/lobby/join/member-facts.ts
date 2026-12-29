/* @layer core @kind logic */
import type { Lobby, LobbyMember } from '@archipelia/model';
import { hostTokenMatches } from './host-token-matches';
import type { JoinHello } from './join-lobby.type';

const memberFacts = (lobby: Lobby, { protocolVersion, buildCode, game, host }: JoinHello): Partial<LobbyMember> => ({
  protocol: protocolVersion,
  ...(buildCode === undefined ? {} : { buildCode }),
  ...(game ? { game } : {}),
  ...(hostTokenMatches(lobby, host) ? { host: true as const } : {}),
});

export { memberFacts };
