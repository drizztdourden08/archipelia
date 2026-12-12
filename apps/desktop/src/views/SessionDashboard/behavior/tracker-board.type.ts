/* @layer renderer-app @kind types */
import type { SpoilerView } from '@archipelia/design';
import type { TrackerFilter, TrackerGroupBy } from '@archipelia/sessions/tracker';

type TrackerBoardState = {
  tab: TrackerFilter;
  setTab: (tab: TrackerFilter) => void;
  by: TrackerGroupBy;
  setBy: (by: TrackerGroupBy) => void;
  view: SpoilerView;
  setView: (view: SpoilerView) => void;
  expanded: readonly string[];
  setExpanded: (keys: readonly string[]) => void;
};

export type { TrackerBoardState };
