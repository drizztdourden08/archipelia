/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { countRows, filterRows, groupRows } from '@archipelia/sessions/tracker';
import type { WatchedChecks } from '@archipelia/sessions/live-room';
import { trackerRootOf } from './tracker-root-of';
import { trackerStatsOf } from './tracker-stats-of';
import { trackerTabIn } from './tracker-tab-in';
import { trackerTabsOf } from './tracker-tabs-of';
import { useTrackerRows } from './useTrackerRows';
import { useTrackerState } from './useTrackerState';

const useTrackerBoard = (sessionId: string, watched: readonly WatchedChecks[]) => {
  const state = useTrackerState();
  const { table, failed, retry, rows, withReach } = useTrackerRows(sessionId, watched);
  const counts = useMemo(() => countRows(rows), [rows]);
  const tab = trackerTabIn(state.tab, withReach);
  const root = useMemo(() => trackerRootOf(groupRows(filterRows(rows, tab), state.by), state.by, withReach), [rows, tab, state.by, withReach]);
  const players = table?.slots.filter(({ player }) => player).length ?? 0;
  return {
    state, table, failed, retry, tab, root,
    stats: trackerStatsOf(counts, players, withReach),
    tabs: trackerTabsOf(counts, withReach),
  };
};

export { useTrackerBoard };
