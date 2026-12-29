/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { seekOf } from './seek-of';

const nextHiders = (lobby: Lobby, players: string[]): string[] => {
  const last = seekOf(lobby).round?.hiders[0];
  const index = last === undefined ? -1 : players.indexOf(last);
  const next = players[(index + 1) % players.length];
  return next === undefined ? [] : [next];
};

export { nextHiders };
