/* @layer renderer-app @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useRunsStore } from '../../../stores/useRunsStore';

const useTrackerTable = (sessionId: string) => {
  const table = useRunsStore((s) => s.trackers[sessionId]);
  const loadTracker = useRunsStore((s) => s.loadTracker);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    setFailed(false);
    if (!sessionId) return;
    loadTracker(sessionId).catch(() => setFailed(true));
  }, [loadTracker, sessionId]);
  useEffect(load, [load]);
  return { table, failed, retry: load };
};

export { useTrackerTable };
