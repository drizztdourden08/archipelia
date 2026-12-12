/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import type { TrackerSlotIds } from '@archipelia/model';
import { slotProgress } from '@archipelia/sessions/tracker';
import type { SlotProgress } from '@archipelia/sessions/tracker';
import { useTrackerRows } from './useTrackerRows';

const useRunProgress = (sessionId: string, checked: readonly TrackerSlotIds[]): SlotProgress[] => {
  const { table, rows, withReach } = useTrackerRows(sessionId, checked);
  return useMemo(() => (table ? slotProgress(table, rows, withReach) : []), [table, rows, withReach]);
};

export { useRunProgress };
