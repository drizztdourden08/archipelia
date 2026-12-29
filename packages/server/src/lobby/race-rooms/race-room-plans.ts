/* @layer core @kind logic */
import type { Lobby, LobbyMember } from '@archipelia/model';
import { DEFAULT_RACE_FORM } from '@drizztdourden08/archipelia-lobby-protocol';
import { RACE_DONE_STATES } from '../race/race.constants';
import { OWN_COPY_SLOT } from './race-rooms.constants';
import type { RaceRoomPlan } from './race-rooms.type';
import { racerSlotNames } from './racer-slot-names';

const racing = (member: LobbyMember): boolean =>
  member.admission === 'approved' && member.racer !== undefined && !RACE_DONE_STATES.includes(member.racer.state);

const raceRoomPlans = (lobby: Lobby): RaceRoomPlan[] => {
  const racers = lobby.members.filter(racing);
  const form = lobby.setup?.form ?? DEFAULT_RACE_FORM;
  switch (form) {
    case 'own-copy':
      return racers.map((member, index) => ({ index, racers: [{ memberId: member.id, slot: OWN_COPY_SLOT }] }));
    case 'shared': {
      const slots = racerSlotNames(racers.map((member) => member.displayName));
      return racers.length === 0 ? [] : [{ index: 0, racers: racers.map((member, index) => ({ memberId: member.id, slot: slots[index] ?? OWN_COPY_SLOT })) }];
    }
  }
};

export { raceRoomPlans };
