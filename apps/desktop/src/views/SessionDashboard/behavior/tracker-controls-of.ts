/* @layer renderer-app @kind logic */
import type { SpoilerTrackerControls } from '@archipelia/design';
import type { TrackerGroupBy } from '@archipelia/sessions/tracker';
import { TRACKER_GROUPS, TRACKER_VIEWS } from './tracker-board.constants';
import type { TrackerBoardState } from './tracker-board.type';

const trackerControlsOf = ({ by, setBy, view, setView }: TrackerBoardState): SpoilerTrackerControls => ({
  groupBy: { label: 'Group by', value: by, options: TRACKER_GROUPS, onChange: (value) => setBy(value as TrackerGroupBy) },
  view: { label: 'Row detail', value: view, options: TRACKER_VIEWS, onChange: setView },
});

export { trackerControlsOf };
