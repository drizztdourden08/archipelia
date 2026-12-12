/* @layer renderer-app @kind types */
import type { IconName } from '@drizztdourden08/tessera/primitives';

type CheckState = 'available' | 'locked' | 'checked' | 'unchecked';

type CheckClass = 'progression' | 'useful' | 'trap' | 'filler';

type CheckTone = 'success' | 'warning' | 'primary' | 'info' | 'neutral';

type CheckView = 'cards' | 'rows';

type Check = {
  id: string;
  item: string;
  itemClass: CheckClass;
  place: string;
  fullPlace: string;
  area: string;
  sphere: string;
  finder: string;
  receiver?: string;
  state: CheckState;
  art: string;
  stateText: string;
};

type CheckFilter = { key: string; label: string; count: number; icon: IconName; tone: CheckTone };

type CheckPlayer = { key: string; name: string; available?: number };

type CheckGroupOption = { value: string; label: string };

type CheckSection = {
  key: string;
  label: string;
  art?: string;
  checked: number;
  total: number;
  available?: number;
  locked?: number;
  checks: readonly Check[];
};

type CheckTrackerProps = {
  filters: readonly CheckFilter[];
  filter: string;
  onFilterChange: (key: string) => void;
  players: readonly CheckPlayer[];
  player: string;
  onPlayerChange: (key: string) => void;
  query: string;
  onQueryChange: (query: string) => void;
  groupOptions: readonly CheckGroupOption[];
  groupBy: string;
  onGroupByChange: (value: string) => void;
  view: CheckView;
  onViewChange: (view: CheckView) => void;
  sections: readonly CheckSection[];
  folded: readonly string[];
  onFoldedChange: (keys: readonly string[]) => void;
  selected: string;
  onSelectedChange: (id: string) => void;
  note?: string;
  emptyLabel: string;
};

type CheckItemProps = { check: Check; selected: boolean; onPick: (id: string) => void };

export type {
  Check, CheckItemProps, CheckFilter, CheckGroupOption, CheckPlayer, CheckSection, CheckState, CheckTone, CheckTrackerProps, CheckView,
};
