/* @layer core @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { roundResultsMessage } from './round-results-message';
import { roundStateMessage } from './round-state-message';
import { seekOf } from './seek-of';

const roundNews = (lobby: Lobby, now: number): PlayServerMessage[] => {
  const { round } = seekOf(lobby);
  if (!round) return [];
  return round.closedAt === undefined ? [roundStateMessage(round, now)] : [roundResultsMessage(lobby, round)];
};

export { roundNews };
