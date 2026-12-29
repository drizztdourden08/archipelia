/* @layer core @kind logic */
import type { SeekFound } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyRound } from '@archipelia/model';

const judgeFind = ({ reveals, findRange }: LobbyRound, hider: string, { place, x, y }: SeekFound): boolean => {
  const sealed = reveals.find((reveal) => reveal.member === hider);
  if (place === undefined || sealed?.place !== place) return false;
  if (findRange === undefined || sealed.x === undefined || sealed.y === undefined) return true;
  if (x === undefined || y === undefined) return false;
  return Math.max(Math.abs(x - sealed.x), Math.abs(y - sealed.y)) <= findRange;
};

export { judgeFind };
