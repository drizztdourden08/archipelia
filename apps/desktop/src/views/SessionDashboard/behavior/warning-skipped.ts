/* @layer renderer-app @kind logic */
import { canSkipWarning } from './can-skip-warning';
import { skippedWarnings } from './skipped-warnings.store';

const warningSkipped = (id: string): boolean => canSkipWarning(id) && skippedWarnings.has(id);

export { warningSkipped };
