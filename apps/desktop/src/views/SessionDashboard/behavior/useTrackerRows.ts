/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { trackerRows } from '@archipelia/sessions/tracker';
import type { TrackerSlotIds } from '@archipelia/model';
import { useTrackerReach } from './useTrackerReach';
import { useTrackerTable } from './useTrackerTable';

const useTrackerRows = (sessionId: string, checked: readonly TrackerSlotIds[]) => {
  const { table, failed, retry } = useTrackerTable(sessionId);
  const reach = useTrackerReach(sessionId, table?.logic === 'ready' && checked.length > 0, checked);
  const rows = useMemo(() => (table ? trackerRows(table, { checked, reach }) : []), [table, checked, reach]);
  return { table, failed, retry, rows, withReach: reach !== null };
};

export { useTrackerRows };
