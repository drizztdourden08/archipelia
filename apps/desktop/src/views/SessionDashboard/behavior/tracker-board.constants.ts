/* @layer renderer-app @kind constants */
import type { SegmentOption, SelectOption } from '@drizztdourden08/tessera/primitives';
import type { SpoilerMark, SpoilerRowState, SpoilerView } from '@archipelia/design';
import type { TrackerLogic } from '@archipelia/model';
import type { TrackerFilter, TrackerRow, TrackerState } from '@archipelia/sessions/tracker';

const TRACKER_TABS: Record<'reach' | 'checks', readonly TrackerFilter[]> = {
  reach: ['available', 'locked', 'checked', 'all'],
  checks: ['unchecked', 'checked', 'all'],
};

const TAB_LABEL: Record<TrackerFilter, string> = {
  available: 'Available', locked: 'Locked', checked: 'Checked', unchecked: 'Not checked', all: 'All',
};

const STATE_TAG: Record<TrackerState, SpoilerRowState> = {
  available: { label: 'Available', color: 'success' },
  locked: { label: 'Locked', color: 'warning' },
  checked: { label: 'Checked', color: 'info' },
  unchecked: { label: 'Not checked', color: 'warning' },
};

const ITEM_MARK: Record<TrackerRow['itemType'], SpoilerMark> = {
  progression: { tone: 'key', label: 'Progression' },
  useful: { tone: 'useful', label: 'Useful' },
  trap: { tone: 'trap', label: 'Trap' },
  filler: { tone: 'filler', label: 'Filler' },
};

const TRACKER_GROUPS: readonly SelectOption[] = [
  { value: 'region', label: 'Region' },
  { value: 'sphere', label: 'Sphere' },
  { value: 'player', label: 'Player' },
];

const TRACKER_VIEWS: SegmentOption<SpoilerView>[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'detailed', label: 'Detailed' },
];

const LOGIC_NOTE: Record<TrackerLogic, string | undefined> = {
  pending: 'Working out what each player can reach. Checks show already.',
  ready: undefined,
  mismatch: 'This world did not regenerate the same way, so the tracker shows checks only.',
  failed: 'The tracker could not work out what each player can reach, so it shows checks only.',
  unavailable: 'This run cannot be regenerated here, so the tracker shows checks only.',
};

const OFFLINE_NOTE = 'Not connected to the room yet. Checks show once it connects.';

const NO_EXPANDED: Record<string, readonly string[]> = {};

const NONE: readonly string[] = [];

export { ITEM_MARK, LOGIC_NOTE, NO_EXPANDED, NONE, OFFLINE_NOTE, STATE_TAG, TAB_LABEL, TRACKER_GROUPS, TRACKER_TABS, TRACKER_VIEWS };
