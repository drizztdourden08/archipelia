/* @layer renderer-app @kind types */
import type { CheckFilter } from '../../CheckTracker.type';

type StatusFiltersProps = { filters: readonly CheckFilter[]; active: string; onChange: (key: string) => void };

export type { StatusFiltersProps };
