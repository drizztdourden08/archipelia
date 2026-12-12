/* @layer renderer-app @kind types */
import type { TagUrgencyColor } from '@drizztdourden08/tessera/primitives';

type SpoilerTone = 'key' | 'useful' | 'trap' | 'filler' | 'unknown';

type SpoilerMark = { tone: SpoilerTone; label: string };

type SpoilerRowState = { label: string; color: TagUrgencyColor };

type SpoilerRowData = {
  id: string;
  primary: string;
  secondary?: string;
  mark?: SpoilerMark;
  state?: SpoilerRowState;
  receiver?: string;
  sphere?: number | null;
  detail?: string;
};

type SpoilerCountKey = 'total' | 'required' | 'others' | 'available' | 'locked' | 'checked';

type SpoilerCount = { key: SpoilerCountKey; value: number; label: string };

type SpoilerGroup = {
  key: string;
  label: string;
  counts: readonly SpoilerCount[];
  rows: readonly SpoilerRowData[];
  children: readonly SpoilerGroup[];
};

type SpoilerView = 'compact' | 'detailed';

type SpoilerGroupsProps = {
  root: SpoilerGroup;
  view: SpoilerView;
  expanded: readonly string[];
  onExpandedChange: (keys: readonly string[]) => void;
  label: string;
  emptyLabel: string;
};

export type {
  SpoilerCount, SpoilerCountKey, SpoilerGroup, SpoilerGroupsProps, SpoilerMark, SpoilerRowData, SpoilerRowState, SpoilerTone, SpoilerView,
};
