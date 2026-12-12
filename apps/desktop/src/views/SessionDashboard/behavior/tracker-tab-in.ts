/* @layer renderer-app @kind logic */
import type { TrackerFilter } from '@archipelia/sessions/tracker';
import { TRACKER_TABS } from './tracker-board.constants';

const trackerTabIn = (tab: TrackerFilter, reach: boolean): TrackerFilter => {
  const tabs = TRACKER_TABS[reach ? 'reach' : 'checks'];
  if (tabs.includes(tab)) return tab;
  return reach ? 'available' : 'unchecked';
};

export { trackerTabIn };
