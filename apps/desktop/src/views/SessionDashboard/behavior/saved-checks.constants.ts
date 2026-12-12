/* @layer renderer-app @kind config */
import type { SavedChecks } from '@archipelia/model';

const NO_SAVED: readonly SavedChecks[] = [];

const SAVED_FAILED = 'The saved checks of this room could not be read.';

export { NO_SAVED, SAVED_FAILED };
