/* @layer renderer-app @kind hook */
import { useCallback } from 'react';
import { useWidgetState } from '@drizztdourden08/brock-react';
import type { SpoilerView } from '@archipelia/design';
import type { TrackerFilter, TrackerGroupBy } from '@archipelia/sessions/tracker';
import { NO_EXPANDED, NONE } from './tracker-board.constants';
import type { TrackerBoardState } from './tracker-board.type';

const useTrackerState = (): TrackerBoardState => {
  const [tab, setTab] = useWidgetState<TrackerFilter>('tab', 'available');
  const [by, setBy] = useWidgetState<TrackerGroupBy>('groupBy', 'region');
  const [view, setView] = useWidgetState<SpoilerView>('view', 'compact');
  const [open, setOpen] = useWidgetState<Record<string, readonly string[]>>('open', NO_EXPANDED);
  const setExpanded = useCallback((keys: readonly string[]) => setOpen((now) => ({ ...now, [by]: keys })), [setOpen, by]);
  return { tab, setTab, by, setBy, view, setView, expanded: open[by] ?? NONE, setExpanded };
};

export { useTrackerState };
