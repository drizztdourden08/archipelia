/* @layer renderer-app @kind logic */
import { skippedWarnings } from './skipped-warnings.store';

const resetSkippedWarnings = (): void => skippedWarnings.clear();

export { resetSkippedWarnings };
