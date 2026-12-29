/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { closeRound } from './close-round';
import { openRound } from './open-round';
import { roundPhaseOf } from './round-phase-of';
import { NO_ROUND } from './seek.constants';

const endRound = (draft: Lobby, now: number): Failure | null => {
  const round = openRound(draft);
  if (!round) return NO_ROUND;
  const phase = roundPhaseOf(round, now);
  if (phase !== 'seeking' && phase !== 'revealing') return { code: 'round-phase', message: `round.end does not fit the ${phase} phase.` };
  if (phase === 'seeking') round.revealFrom = now;
  else closeRound(draft, round, now);
  return null;
};

export { endRound };
