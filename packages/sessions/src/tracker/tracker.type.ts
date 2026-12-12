/* @layer core @kind types */
import type { TrackerSlotIds } from '@archipelia/model';
import type { ItemClass } from '../spoiler/spoiler.type';

type TrackerState = 'available' | 'locked' | 'checked' | 'unchecked';

type TrackerFilter = TrackerState | 'all';

type TrackerGroupBy = 'region' | 'sphere' | 'player';

type TrackerRoom = { checked: readonly TrackerSlotIds[]; reach: readonly TrackerSlotIds[] | null };

type TrackerRow = {
  key: string;
  slot: number;
  finder: string;
  location: string;
  region: string | null;
  sphere: number | null;
  item: string;
  receiver: string;
  own: boolean;
  itemType: ItemClass;
  state: TrackerState;
};

type TrackerBucket = { key: string; label: string; rows: TrackerRow[] };

type TrackerCounts = Record<TrackerState, number> & { total: number };

type SlotProgress = { slot: number; name: string; total: number; checked: number; available: number | null; locked: number | null };

type IdSets = Map<number, Set<number>>;

export type { IdSets, SlotProgress, TrackerBucket, TrackerCounts, TrackerFilter, TrackerGroupBy, TrackerRoom, TrackerRow, TrackerState };
