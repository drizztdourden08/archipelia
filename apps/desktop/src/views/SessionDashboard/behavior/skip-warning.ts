/* @layer renderer-app @kind logic */
import { canSkipWarning } from './can-skip-warning';
import { skippedWarnings } from './skipped-warnings.store';

const skipWarning = (id: string): void => {
  if (canSkipWarning(id)) skippedWarnings.add(id);
};

export { skipWarning };
