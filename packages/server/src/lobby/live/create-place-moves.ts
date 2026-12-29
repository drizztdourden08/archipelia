/* @layer core @kind logic */
import { PLACE_CHANGE_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';

const createPlaceMoves = () => {
  const moves = new Map<string, { place: string; at: number }>();

  return (key: string, place: string, now: number): boolean => {
    for (const [other, move] of moves) if (now - move.at >= PLACE_CHANGE_MIN_INTERVAL_MS) moves.delete(other);
    const last = moves.get(key);
    if (last) return last.place === place;
    moves.set(key, { place, at: now });
    return true;
  };
};

export { createPlaceMoves };
