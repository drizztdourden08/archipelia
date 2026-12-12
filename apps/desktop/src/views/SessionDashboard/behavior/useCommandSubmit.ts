/* @layer renderer-app @kind hook */
import { useCallback } from 'react';
import { batchLinesOf } from './batch-lines';
import { confirmCommandOf } from './confirm-command-of';
import { warningSkipped } from './skipped-warnings';

type CommandSubmitDeps = {
  send: (line: string) => Promise<boolean>;
  clear: () => void;
  confirm: (line: string) => Promise<boolean>;
  startBatch: (lines: readonly string[]) => boolean;
};

const useCommandSubmit = ({ send, clear, confirm, startBatch }: CommandSubmitDeps) =>
  useCallback((text: string): boolean => {
    const lines = batchLinesOf(text);
    if (lines.length > 1) return startBatch(lines);
    const line = lines[0] ?? text;
    const command = confirmCommandOf(line);
    if (command === undefined || warningSkipped(command.id)) {
      void send(line);
      return true;
    }
    void confirm(line).then((confirmed) => {
      if (!confirmed) return;
      void send(line);
      clear();
    });
    return false;
  }, [send, clear, confirm, startBatch]);

export { useCommandSubmit };
