/* @layer renderer-app @kind config */
import type { IconName } from '@drizztdourden08/tessera/primitives';
import type { CheckClass, CheckState } from './CheckTracker.type';

const CHECK_FIELDS = ['id', 'item', 'itemClass', 'place', 'fullPlace', 'area', 'sphere', 'finder', 'receiver', 'state', 'stateText'] as const;

const STATE_LABEL: Record<CheckState, string> = {
  available: 'Available',
  locked: 'Locked',
  checked: 'Checked',
  unchecked: 'Not checked',
};

const CLASS_LABEL: Record<CheckClass, string> = {
  progression: 'Progression',
  useful: 'Useful',
  trap: 'Trap',
  filler: 'Filler',
};

const STATE_ICON: Record<CheckState, IconName> = {
  available: 'lock-open',
  locked: 'lock',
  checked: 'check',
  unchecked: 'lock-open',
};

const VIEW_OPTIONS = [
  { value: 'cards', icon: 'layout-grid', hint: { label: 'Cards', description: 'Show each check as a card.' } },
  { value: 'rows', icon: 'list', hint: { label: 'Rows', description: 'Show each check as a compact row.' } },
] as const;

const TRACKER_TEXT = {
  everyone: 'Everyone',
  search: 'Search',
  groupBy: 'Group by',
  view: 'Show as',
  filters: 'Show checks',
  players: 'Player',
  close: 'Close details',
  details: 'Check details',
  available: 'available',
  locked: 'locked',
  notChecked: 'not checked',
  for: 'for',
} as const;

const DETAIL_LABEL = { where: 'Where', area: 'Area', sphere: 'Sphere', found: 'Found by', goes: 'Goes to' } as const;

const AVATAR_TINTS = ['amber', 'teal', 'rose', 'blue', 'lime', 'orange', 'pink', 'green', 'cyan', 'violet'] as const;

export { AVATAR_TINTS, CHECK_FIELDS, CLASS_LABEL, DETAIL_LABEL, STATE_ICON, STATE_LABEL, TRACKER_TEXT, VIEW_OPTIONS };
