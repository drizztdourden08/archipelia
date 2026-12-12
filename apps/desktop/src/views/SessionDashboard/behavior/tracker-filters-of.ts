/* @layer renderer-app @kind logic */
import type { CheckFilter } from '@archipelia/design';
import type { TrackerCounts } from '@archipelia/sessions/tracker';
import { TAB_ICON, TAB_LABEL, TAB_TONE, TRACKER_TABS } from './tracker-board.constants';

const trackerFiltersOf = (counts: TrackerCounts, reach: boolean): CheckFilter[] =>
  TRACKER_TABS[reach ? 'reach' : 'checks'].map((tab) => ({
    key: tab,
    label: TAB_LABEL[tab],
    count: tab === 'all' ? counts.total : counts[tab],
    icon: TAB_ICON[tab],
    tone: TAB_TONE[tab],
  }));

export { trackerFiltersOf };
