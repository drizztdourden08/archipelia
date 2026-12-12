/* @layer renderer-app @kind logic */
import type { RoomPlayer } from '@archipelia/sessions/live-room';
import type { SavedChecks } from '@archipelia/model';

const knownChecks = (logChecks: Readonly<Record<string, number>>, players: readonly RoomPlayer[], saved: readonly SavedChecks[]): Record<string, number> => {
  const known = { ...logChecks };
  saved.forEach(({ slot, ids }) => {
    const player = players.find((entry) => entry.slot === slot);
    if (player) known[player.name] = Math.max(known[player.name] ?? 0, ids.length);
  });
  return known;
};

export { knownChecks };
