/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import type { WatchedChecks } from '@archipelia/sessions/live-room';
import { slotProgress } from '@archipelia/sessions/tracker';
import type { SlotProgress } from '@archipelia/sessions/tracker';
import { useTrackerRows } from './useTrackerRows';

const useRunProgress = (sessionId: string, watched: readonly WatchedChecks[]): SlotProgress[] => {
  const { table, rows, withReach } = useTrackerRows(sessionId, watched);
  return useMemo(() => (table ? slotProgress(table, rows, withReach) : []), [table, rows, withReach]);
};

export { useRunProgress };
