/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { RACE_DONE_STATES } from './race.constants';

const raceDone = ({ members }: Lobby): boolean => {
  const racers = members.flatMap((member) => (member.racer ? [{ admission: member.admission, state: member.racer.state }] : []));
  return racers.length > 0 && racers.every(({ admission, state }) => admission !== 'approved' || RACE_DONE_STATES.includes(state));
};

export { raceDone };
