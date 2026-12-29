/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { allClaimed } from './all-claimed';
import { allRevealed } from './all-revealed';
import { closeRound } from './close-round';
import { openRound } from './open-round';
import { roundPhaseOf } from './round-phase-of';

const settleRound = (draft: Lobby, now: number, connected: readonly string[]): void => {
  const round = openRound(draft);
  if (!round) return;
  const phase = roundPhaseOf(round, now);
  if (phase === 'seeking' && allClaimed(round, connected)) round.revealFrom = now;
  if (roundPhaseOf(round, now) === 'revealing' && allRevealed(round)) closeRound(draft, round, now);
};

export { settleRound };
