/* @layer renderer-app @kind hook */
import { useEffect, useRef, useState } from 'react';
import type { TrackerSlotIds } from '@archipelia/model';
import { appApi } from '../../../ipc/app-api';
import type { ReachAnswer, ReachFlight } from './tracker-board.type';

const useTrackerReach = (sessionId: string, ready: boolean, checked: readonly TrackerSlotIds[]) => {
  const [answer, setAnswer] = useState<ReachAnswer | null>(null);
  const flight = useRef<ReachFlight>({ busy: false, next: null });
  useEffect(() => {
    if (!ready) return undefined;
    let live = true;
    const ask = () => {
      flight.current.busy = true;
      void appApi().sessionsTrackerReach(sessionId, [...checked])
        .then((reach) => { if (live && reach) setAnswer({ sessionId, reach }); }, () => undefined)
        .finally(() => {
          const { next } = flight.current;
          flight.current = { busy: false, next: null };
          next?.();
        });
    };
    if (flight.current.busy) flight.current.next = ask;
    else ask();
    return () => { live = false; };
  }, [sessionId, ready, checked]);
  return ready && answer?.sessionId === sessionId ? answer.reach : null;
};

export { useTrackerReach };
