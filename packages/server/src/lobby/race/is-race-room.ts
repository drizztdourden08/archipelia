/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { kindOf } from '../state/kind-of';

const isRaceRoom = (lobby: Lobby): boolean => {
  const { play, room } = kindOf(lobby);
  return play === 'race' && room !== 'game';
};

export { isRaceRoom };
