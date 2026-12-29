/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { ROOM_TTL_MS } from '../lobby.constants';
import { raceOf } from './race-of';

const closeRace = (draft: Lobby, now: number): void => {
  draft.phase = 'finished';
  draft.race = { ...raceOf(draft), endedAt: now };
  draft.closesAt = now + ROOM_TTL_MS;
};

export { closeRace };
