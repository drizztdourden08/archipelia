/* @layer core @kind logic */
import type { RoundPhase } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyRound } from '@archipelia/model';

const roundPhaseOf = ({ closedAt, revealFrom, hideEndsAt, seekEndsAt }: LobbyRound, now: number): RoundPhase => {
  if (closedAt !== undefined) return 'over';
  if (now < hideEndsAt) return 'hiding';
  if (revealFrom !== undefined) return 'revealing';
  return seekEndsAt !== undefined && now >= seekEndsAt ? 'revealing' : 'seeking';
};

export { roundPhaseOf };
