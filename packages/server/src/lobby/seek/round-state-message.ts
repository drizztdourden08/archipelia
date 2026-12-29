/* @layer core @kind logic */
import type { RoundState } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyRound } from '@archipelia/model';
import { claimStateOf } from './claim-state-of';
import { roundPhaseOf } from './round-phase-of';

const roundStateMessage = (round: LobbyRound, now: number): RoundState => ({
  type: 'round.state',
  round: round.number,
  phase: roundPhaseOf(round, now),
  hiders: round.hiders,
  seekers: round.seekers,
  startedAt: round.startedAt,
  hideEndsAt: round.hideEndsAt,
  ...(round.seekEndsAt === undefined ? {} : { seekEndsAt: round.seekEndsAt }),
  committed: round.commits.map((commit) => commit.member),
  claims: round.claims.map((claim) => ({ seeker: claim.seeker, hider: claim.hider, at: claim.at, state: claimStateOf(claim) })),
});

export { roundStateMessage };
