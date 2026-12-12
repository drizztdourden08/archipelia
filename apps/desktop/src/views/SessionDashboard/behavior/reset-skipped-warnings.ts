/* @layer renderer-app @kind logic */
import { skippedWarnings } from './skipped-warning-ids';

const resetSkippedWarnings = (): void => skippedWarnings.clear();

export { resetSkippedWarnings };
