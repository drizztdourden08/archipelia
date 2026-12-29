/* @layer core @kind logic */
import type { Lobby, LobbyRound } from '@archipelia/model';
import { seekOf } from './seek-of';

const openRound = (lobby: Lobby): LobbyRound | undefined => {
  const { round } = seekOf(lobby);
  return round?.closedAt === undefined ? round : undefined;
};

export { openRound };
