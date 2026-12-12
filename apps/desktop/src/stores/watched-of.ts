/* @layer renderer-app @kind logic */
import type { Client } from 'archipelago.js';
import type { WatchedChecks } from '@archipelia/sessions/live-room';

const watchedOf = (room: Client): WatchedChecks => ({
  team: room.players.self.team,
  slot: room.players.self.slot,
  checked: room.room.checkedLocations.length,
  checkedIds: [...room.room.checkedLocations],
  total: room.room.allLocations.length,
});

const withWatched = (list: readonly WatchedChecks[], entry: WatchedChecks): WatchedChecks[] => [
  ...list.filter((other) => other.team !== entry.team || other.slot !== entry.slot),
  entry,
];

export { watchedOf, withWatched };
