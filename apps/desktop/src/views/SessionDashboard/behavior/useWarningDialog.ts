/* @layer renderer-app @kind hook */
import { useCallback, useRef, useState } from 'react';
import type { ConsoleCommand } from '@archipelia/sessions/console-commands';
import { canSkipWarning } from './can-skip-warning';
import { skipWarning } from './skip-warning';
import { warningSkipped } from './warning-skipped';
import type { AnswerWarning, AskWarning, PendingWarning } from './warning.type';

const useWarningDialog = () => {
  const [pending, setPending] = useState<PendingWarning | null>(null);
  const current = useRef<PendingWarning | null>(null);

  const ask: AskWarning = useCallback((command: ConsoleCommand, line: string) => new Promise<boolean>((resolve) => {
    if (warningSkipped(command.id)) {
      resolve(true);
      return;
    }
    current.current?.resolve(false);
    current.current = { command, line, resolve };
    setPending(current.current);
  }), []);

  const answer: AnswerWarning = useCallback((confirmed, dontAskAgain) => {
    const open = current.current;
    if (!open) return;
    current.current = null;
    setPending(null);
    if (confirmed && dontAskAgain && canSkipWarning(open.command.id)) skipWarning(open.command.id);
    open.resolve(confirmed);
  }, []);

  return { answer, ask, pending };
};

export { useWarningDialog };
