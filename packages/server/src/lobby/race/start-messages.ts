/* @layer core @kind logic */
import type { RaceStart } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { raceOf } from './race-of';

const startMessages = (lobby: Lobby): RaceStart[] => {
  const { startAt, countdownMs = 0, visibility } = raceOf(lobby);
  return startAt === undefined ? [] : [{ type: 'race.start', at: startAt, countdownMs, visibility }];
};

export { startMessages };
