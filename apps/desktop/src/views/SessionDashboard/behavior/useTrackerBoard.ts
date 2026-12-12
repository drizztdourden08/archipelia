/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { countRows, filterRows, groupRows, trackerRows } from '@archipelia/sessions/tracker';
import type { WatchedChecks } from '@archipelia/sessions/live-room';
import { trackerCheckedOf } from './tracker-checked-of';
import { trackerRootOf } from './tracker-root-of';
import { trackerStatsOf } from './tracker-stats-of';
import { trackerTabIn } from './tracker-tab-in';
import { trackerTabsOf } from './tracker-tabs-of';
import { useTrackerReach } from './useTrackerReach';
import { useTrackerState } from './useTrackerState';
import { useTrackerTable } from './useTrackerTable';

const useTrackerBoard = (sessionId: string, watched: readonly WatchedChecks[]) => {
  const state = useTrackerState();
  const { table, failed, retry } = useTrackerTable(sessionId);
  const checked = useMemo(() => trackerCheckedOf(watched), [watched]);
  const reach = useTrackerReach(sessionId, table?.logic === 'ready', checked);
  const withReach = reach !== null;
  const rows = useMemo(() => (table ? trackerRows(table, { checked, reach }) : []), [table, checked, reach]);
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
