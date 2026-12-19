/* @layer renderer-app @kind constants */
import type { CheckGroupOption, CheckState, CheckTone } from '@archipelia/design';
import type { IconName } from '@drizztdourden08/tessera/primitives';
import type { TrackerLogic } from '@archipelia/model';
import type { TrackerFilter } from '@archipelia/sessions/tracker';

const TRACKER_TABS: Record<'reach' | 'checks', readonly TrackerFilter[]> = {
  reach: ['available', 'locked', 'checked', 'all'],
  checks: ['unchecked', 'checked', 'all'],
};

const TAB_LABEL: Record<TrackerFilter, string> = {
  available: 'Available', locked: 'Locked', checked: 'Checked', unchecked: 'Not checked', all: 'All',
};

const TAB_ICON: Record<TrackerFilter, IconName> = {
  available: 'lock-open', locked: 'lock', checked: 'check', unchecked: 'lock-open', all: 'list',
};

const TAB_TONE: Record<TrackerFilter, CheckTone> = {
  available: 'success', locked: 'warning', checked: 'primary', unchecked: 'info', all: 'neutral',
};

const TRACKER_GROUPS: readonly CheckGroupOption[] = [
  { value: 'region', label: 'Area' },
  { value: 'sphere', label: 'Sphere' },
  { value: 'player', label: 'Player' },
];

const STATE_TEXT: Record<CheckState, (finder: string) => string> = {
  available: (finder) => `${finder} can get this now`,
  locked: (finder) => `${finder} cannot reach this yet`,
  checked: (finder) => `${finder} already found this`,
  unchecked: () => 'Not checked yet',
};

const LOGIC_NOTE: Record<TrackerLogic, string | undefined> = {
  pending: 'Working out what each player can reach. Checks show already.',
  ready: undefined,
  mismatch: 'This world did not regenerate the same way, so the tracker shows checks only.',
  failed: 'The tracker could not work out what each player can reach, so it shows checks only.',
  unavailable: 'This run cannot be regenerated here, so the tracker shows checks only.',
};

const OFFLINE_NOTE = 'Not connected to the room yet. Checks show once it connects.';

const EMPTY_LABEL = 'No check is in this list.';

const NO_SEED_LABEL = 'The tracker shows here once this run has its seed.';

const NO_FOLDED: Record<string, readonly string[]> = {};

const NONE: readonly string[] = [];

export { EMPTY_LABEL, LOGIC_NOTE, NO_FOLDED, NO_SEED_LABEL, NONE, OFFLINE_NOTE, STATE_TEXT, TAB_ICON, TAB_LABEL, TAB_TONE, TRACKER_GROUPS, TRACKER_TABS };
