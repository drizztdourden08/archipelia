/* @layer core @kind logic */
import type { HiderVerdict } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyRound } from '@archipelia/model';
import type { RoundVerdicts } from './seek.type';

const verdictOf = ({ commits, reveals }: LobbyRound, hider: string): HiderVerdict => {
  if (reveals.some((reveal) => reveal.member === hider)) return 'revealed';
  return commits.some((commit) => commit.member === hider) ? 'unrevealed' : 'absent';
};

const verdictsOf = (round: LobbyRound): RoundVerdicts => new Map(round.hiders.map((hider) => [hider, verdictOf(round, hider)]));

export { verdictsOf };
