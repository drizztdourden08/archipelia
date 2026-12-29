/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { isSeekRoom } from '../seek/is-seek-room';
import { openRound } from '../seek/open-round';
import { roundPhaseOf } from '../seek/round-phase-of';
import type { LiveRole, LiveRound } from './live.type';
import { seekVisibility } from './seek-visibility';

const liveRoundOf = (lobby: Lobby, now: number): LiveRound | null => {
  const round = isSeekRoom(lobby) ? openRound(lobby) : undefined;
  if (!round) return null;
  const roleOf = (member: string): LiveRole => {
    if (round.hiders.includes(member)) return 'hider';
    return round.seekers.includes(member) ? 'seeker' : 'none';
  };
  return { phase: roundPhaseOf(round, now), roleOf, visibility: seekVisibility(lobby) };
};

export { liveRoundOf };
