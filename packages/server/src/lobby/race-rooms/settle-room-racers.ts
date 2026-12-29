/* @layer core @kind logic */
import type { Lobby, LobbyRaceRoom } from '@archipelia/model';
import type { RunTally } from '@archipelia/sessions';
import { RACE_DONE_STATES } from '../race/race.constants';
import { raceOf } from '../race/race-of';
import { CHECKS_INDEX } from './race-rooms.constants';

const settleRoomRacers = (draft: Lobby, { racers }: LobbyRaceRoom, tally: RunTally, now: number): void => {
  const startAt = raceOf(draft).startAt ?? now;
  for (const { memberId, slot } of racers) {
    const racer = draft.members.find((member) => member.id === memberId)?.racer;
    if (!racer || RACE_DONE_STATES.includes(racer.state)) continue;
    const values = [...(racer.progress?.values ?? [])];
    values[CHECKS_INDEX] = tally.checks[slot] ?? 0;
    racer.progress = { ...racer.progress, values };
    racer.arrivedAt = now;
    const goalAt = tally.goals[slot];
    if (goalAt !== undefined) Object.assign(racer, { state: 'finished', timeMs: Math.max(0, goalAt - startAt) });
  }
};

export { settleRoomRacers };
