/* @layer electron-main @kind logic */
import type { WatchedChecks } from '@archipelia/sessions/live-room';

const withWatched = (list: readonly WatchedChecks[], entry: WatchedChecks): WatchedChecks[] => [
  ...list.filter((other) => other.team !== entry.team || other.slot !== entry.slot),
  entry,
];

export { withWatched };
