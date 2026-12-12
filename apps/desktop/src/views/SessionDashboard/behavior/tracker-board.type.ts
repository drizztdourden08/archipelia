/* @layer renderer-app @kind types */
import type { CheckView } from '@archipelia/design';
import type { TrackerFilter, TrackerGroupBy } from '@archipelia/sessions/tracker';

type TrackerBoardState = {
  tab: TrackerFilter;
  setTab: (tab: TrackerFilter) => void;
  by: TrackerGroupBy;
  setBy: (by: TrackerGroupBy) => void;
  player: string;
  setPlayer: (player: string) => void;
  look: CheckView;
  setLook: (look: CheckView) => void;
  folded: readonly string[];
  setFolded: (keys: readonly string[]) => void;
  query: string;
  setQuery: (query: string) => void;
  selected: string;
  setSelected: (id: string) => void;
};

export type { TrackerBoardState };
