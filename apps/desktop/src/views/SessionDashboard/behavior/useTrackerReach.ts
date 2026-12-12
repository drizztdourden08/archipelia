/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import type { TrackerSlotIds } from '@archipelia/model';
import { useRunsStore } from '../../../stores/useRunsStore';

const useTrackerReach = (sessionId: string, ready: boolean, checked: readonly TrackerSlotIds[]) => {
  const askReach = useRunsStore((s) => s.askReach);
  const reach = useRunsStore((s) => s.reach[sessionId]);
  useEffect(() => {
    if (ready) askReach(sessionId, checked);
  }, [askReach, sessionId, ready, checked]);
  return ready ? reach ?? null : null;
};

export { useTrackerReach };
