/* @layer core @kind types */
import type { SpoilerLevel, TrackerSlotIds, TrackerTable } from '@archipelia/model';

type TrackerStart = {
  zip: string;
  regenerate?: { playersDir: string; seed: string; spoiler: SpoilerLevel; skipBalancing?: boolean; options?: Record<string, string> };
  onTable: (table: TrackerTable) => void;
  onExit?: (code: number) => void;
  onLine?: (line: string) => void;
};

type TrackerProcess = {
  reach: (checked: readonly TrackerSlotIds[]) => Promise<TrackerSlotIds[]>;
  stop: () => Promise<void>;
};

type TrackerMessage =
  | { type: 'table'; table: TrackerTable }
  | { type: 'reach'; id: number; reach: TrackerSlotIds[] }
  | { type: 'error'; id: number | null; detail: string };

type ReachWaiter = { resolve: (reach: TrackerSlotIds[]) => void; reject: (error: Error) => void };

export type { ReachWaiter, TrackerMessage, TrackerProcess, TrackerStart };
