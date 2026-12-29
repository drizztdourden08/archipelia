/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { roundPhaseOf } from './round-phase-of';
import { seekOf } from './seek-of';

const roundMark = (lobby: Lobby, now: number): string => {
  const { round } = seekOf(lobby);
  return round ? `${round.number}/${roundPhaseOf(round, now)}` : '';
};

export { roundMark };
