/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { kindOf } from '../state/kind-of';

const isSeekRoom = (lobby: Lobby): boolean => {
  const { play, room } = kindOf(lobby);
  return play === 'seek' && room === 'self';
};

export { isSeekRoom };
