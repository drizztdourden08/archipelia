/* @layer renderer-app @kind hook */
import { useCallback } from 'react';
import { confirmCommandOf } from './confirm-command-of';
import type { AskWarning } from './warning.type';

const useLineConfirm = (ask: AskWarning) =>
  useCallback((line: string): Promise<boolean> => {
    const command = confirmCommandOf(line);
    return command === undefined ? Promise.resolve(true) : ask(command, line);
  }, [ask]);

export { useLineConfirm };
