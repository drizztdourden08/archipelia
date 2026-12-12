/* @layer renderer-app @kind logic */
import type { TabItem } from '@drizztdourden08/tessera/primitives';
import type { TrackerCounts, TrackerFilter } from '@archipelia/sessions/tracker';
import { TAB_LABEL, TRACKER_TABS } from './tracker-board.constants';

const badgeOf = (counts: TrackerCounts, tab: TrackerFilter) => (tab === 'all' ? counts.total : counts[tab]);

const trackerTabsOf = (counts: TrackerCounts, reach: boolean): TabItem[] =>
  TRACKER_TABS[reach ? 'reach' : 'checks'].map((tab) => ({ id: tab, label: TAB_LABEL[tab], badge: badgeOf(counts, tab) }));

export { trackerTabsOf };
