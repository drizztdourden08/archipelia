/* @layer renderer-app @kind types */
import type { SavedChecks, Session, TrackerSlotIds, TrackerTable } from '@archipelia/model';
import type { HostLogLine } from '@archipelia/hosts';
import type { SessionEvent } from '@archipelia/sessions';

type RunsState = {
  runs: Session[];
  loaded: boolean;
  failed: boolean;
  logs: Record<string, HostLogLine[]>;
  trackers: Record<string, TrackerTable>;
  reach: Record<string, TrackerSlotIds[]>;
  saved: Record<string, SavedChecks[]>;
  askReach: (id: string, checked: readonly TrackerSlotIds[]) => void;
  load: () => Promise<void>;
  stop: (id: string) => Promise<void>;
  cancel: (id: string) => Promise<void>;
  command: (id: string, cmd: string) => Promise<void>;
  loadLog: (id: string) => Promise<void>;
  loadTracker: (id: string) => Promise<void>;
  loadSaved: (id: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  apply: (event: SessionEvent) => void;
};

export type { RunsState };
