/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { trackerRows } from '@archipelia/sessions/tracker';
import type { WatchedChecks } from '@archipelia/sessions/live-room';
import { trackerCheckedOf } from './tracker-checked-of';
import { useTrackerReach } from './useTrackerReach';
import { useTrackerTable } from './useTrackerTable';

const useTrackerRows = (sessionId: string, watched: readonly WatchedChecks[]) => {
  const { table, failed, retry } = useTrackerTable(sessionId);
  const checked = useMemo(() => trackerCheckedOf(watched), [watched]);
  const reach = useTrackerReach(sessionId, table?.logic === 'ready', checked);
  const rows = useMemo(() => (table ? trackerRows(table, { checked, reach }) : []), [table, checked, reach]);
  return { table, failed, retry, rows, withReach: reach !== null };
};

export { useTrackerRows };
