/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { seekOf } from './seek-of';

const nextHiders = (lobby: Lobby, players: string[]): string[] => {
  const order = lobby.members.map((member) => member.id);
  const last = seekOf(lobby).round?.hiders[0];
  const index = last === undefined ? -1 : order.indexOf(last);
  const next = [...order.slice(index + 1), ...order.slice(0, index + 1)].find((member) => players.includes(member));
  return next === undefined ? [] : [next];
};

export { nextHiders };
