/* @layer renderer-app @kind types */
import type { CheckGroupOption, CheckView } from '../../CheckTracker.type';

type TrackerToolsProps = {
  query: string;
  onQueryChange: (query: string) => void;
  groupOptions: readonly CheckGroupOption[];
  groupBy: string;
  onGroupByChange: (value: string) => void;
  view: CheckView;
  onViewChange: (view: CheckView) => void;
};

export type { TrackerToolsProps };
