/* @layer renderer-app @kind logic */
import type { SpoilerTrackerStat } from '@archipelia/design';
import type { TrackerCounts } from '@archipelia/sessions/tracker';

const trackerStatsOf = (counts: TrackerCounts, players: number, reach: boolean): SpoilerTrackerStat[] => [
  { key: 'total', label: 'locations', value: counts.total, icon: 'list' },
  { key: 'checked', label: 'checked', value: counts.checked, icon: 'circle-check' },
  ...(reach
    ? [
        { key: 'available', label: 'available now', value: counts.available, icon: 'lock-open', title: 'Locations a player can reach with what the room has found' } as const,
        { key: 'locked', label: 'locked', value: counts.locked, icon: 'lock' } as const,
      ]
    : []),
  { key: 'players', label: 'players', value: players, icon: 'users' },
];

export { trackerStatsOf };
