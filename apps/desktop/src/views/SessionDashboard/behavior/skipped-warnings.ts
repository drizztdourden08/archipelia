/* @layer renderer-app @kind logic */
import { ALWAYS_ASK } from './skipped-warnings.constants';

const skipped = new Set<string>();

const canSkipWarning = (id: string): boolean => !ALWAYS_ASK.has(id);

const warningSkipped = (id: string): boolean => canSkipWarning(id) && skipped.has(id);

const skipWarning = (id: string): void => {
  if (canSkipWarning(id)) skipped.add(id);
};

const resetSkippedWarnings = (): void => skipped.clear();

export { canSkipWarning, resetSkippedWarnings, skipWarning, warningSkipped };
