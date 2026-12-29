/* @layer core @kind logic */
import type { Failure, RoundPhase } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyRound } from '@archipelia/model';
import { openRound } from './open-round';
import { roundPhaseOf } from './round-phase-of';
import { NO_ROUND, OTHER_ROUND } from './seek.constants';

const roundAt = (draft: Lobby, number: number, phases: readonly RoundPhase[], now: number): LobbyRound | Failure => {
  const round = openRound(draft);
  if (!round) return NO_ROUND;
  if (round.number !== number) return OTHER_ROUND;
  const phase = roundPhaseOf(round, now);
  return phases.includes(phase) ? round : { code: 'round-phase', message: `This message does not fit the ${phase} phase.` };
};

export { roundAt };
