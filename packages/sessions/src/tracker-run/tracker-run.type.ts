/* @layer core @kind types */
import type { TrackerProcess } from '@archipelia/engine';
import type { EngineRuntime, Session, SessionOutput, TrackerTable } from '@archipelia/model';

type TrackerEntry = {
  table: TrackerTable;
  ready: Promise<boolean>;
  handle?: TrackerProcess;
};

type TrackedSession = Session & { output: SessionOutput };

type TrackerEngine = { runtime: EngineRuntime; complete: boolean; hostOptions?: Record<string, string> };

export type { TrackedSession, TrackerEngine, TrackerEntry };
