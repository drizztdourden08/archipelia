/* @layer renderer-app @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import type { HostLogLine } from '@archipelia/hosts';
import { REPLY_WINDOW_MS } from '../SessionDashboard.constants';

type Waiter = { since: number; done: () => void };

const useReplyWait = (lines: readonly HostLogLine[]) => {
  const latest = useRef(lines);
  const waiters = useRef(new Set<Waiter>());

  useEffect(() => {
    latest.current = lines;
    waiters.current.forEach((waiter) => {
      if (lines.some((line) => line.at >= waiter.since)) waiter.done();
    });
  }, [lines]);

  return useCallback((since: number) => new Promise<void>((resolve) => {
    const waiter: Waiter = {
      since,
      done: () => {
        clearTimeout(timer);
        waiters.current.delete(waiter);
        resolve();
      },
    };
    const timer = setTimeout(waiter.done, REPLY_WINDOW_MS);
    waiters.current.add(waiter);
    if (latest.current.some((line) => line.at >= since)) waiter.done();
  }), []);
};

export { useReplyWait };
