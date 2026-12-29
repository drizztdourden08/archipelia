/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { hostTokenMatches } from '../join/host-token-matches';
import { kindOf } from '../state/kind-of';
import { isRaceRoom } from './is-race-room';
import { LATE_PHASES, RACE_PHASES } from './race.constants';
import { raceOf } from './race-of';

const raceAdmits = (lobby: Lobby, host: string | undefined): boolean => {
  if (!isRaceRoom(lobby) || !RACE_PHASES.includes(lobby.phase)) return false;
  const lateJoins = raceOf(lobby).lateJoin && kindOf(lobby).room === 'self' && LATE_PHASES.includes(lobby.phase);
  return hostTokenMatches(lobby, host) || lateJoins;
};

export { raceAdmits };
