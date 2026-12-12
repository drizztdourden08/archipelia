/* @layer renderer-app @kind types */
import type { SpoilerView } from '@archipelia/design';
import type { TrackerSlotIds } from '@archipelia/model';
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

type ReachFlight = { busy: boolean; next: (() => void) | null };

type ReachAnswer = { sessionId: string; reach: TrackerSlotIds[] };

export type { ReachAnswer, ReachFlight, TrackerBoardState };
