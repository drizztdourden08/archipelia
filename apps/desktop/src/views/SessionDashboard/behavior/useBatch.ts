/* @layer renderer-app @kind hook */
import { useCallback, useRef, useState } from 'react';
import type { BatchProgress } from './batch.type';
import { runBatch } from './run-batch';

type BatchIo = {
  send: (line: string) => Promise<boolean>;
  confirm: (line: string) => Promise<boolean>;
  waitReply: (since: number) => Promise<void>;
};

const useBatch = ({ send, confirm, waitReply }: BatchIo) => {
  const [progress, setProgress] = useState<BatchProgress | null>(null);
  const running = useRef(false);
  const stopRequested = useRef(false);

  const start = useCallback((lines: readonly string[]): boolean => {
    if (running.current) return false;
    running.current = true;
    stopRequested.current = false;
    void runBatch(lines, { send, confirm, waitReply, stopped: () => stopRequested.current, onProgress: setProgress })
      .finally(() => { running.current = false; });
    return true;
  }, [send, confirm, waitReply]);

  const stop = useCallback(() => { stopRequested.current = true; }, []);
  const dismiss = useCallback(() => setProgress(null), []);

  return { dismiss, progress, start, stop };
};

export { useBatch };
