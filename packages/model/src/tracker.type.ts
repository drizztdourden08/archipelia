/* @layer core @kind types */
type TrackerLogic = 'pending' | 'ready' | 'mismatch' | 'failed' | 'unavailable';

type TrackerSlot = { slot: number; name: string; game: string; player: boolean };

type TrackerLocation = {
  slot: number;
  id: number;
  name: string;
  region: string | null;
  sphere: number | null;
  item: string;
  receiver: number;
  flags: number;
};

type TrackerTable = {
  logic: TrackerLogic;
  detail: string | null;
  slots: TrackerSlot[];
  locations: TrackerLocation[];
};

type TrackerSlotIds = { slot: number; ids: number[] };

type SavedChecks = TrackerSlotIds & { team: number };

export type { SavedChecks, TrackerLocation, TrackerLogic, TrackerSlot, TrackerSlotIds, TrackerTable };
