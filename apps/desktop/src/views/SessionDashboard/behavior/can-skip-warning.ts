/* @layer renderer-app @kind logic */
import { ALWAYS_ASK } from './skipped-warnings.constants';

const canSkipWarning = (id: string): boolean => !ALWAYS_ASK.has(id);

export { canSkipWarning };
