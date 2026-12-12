/* @layer core @kind types */
import type { TrackerProcess } from '@archipelia/engine';
import type { Session, SessionOutput, TrackerTable } from '@archipelia/model';

type TrackerEntry = {
  table: TrackerTable;
  ready: Promise<boolean>;
  handle?: TrackerProcess;
};

type TrackedSession = Session & { output: SessionOutput };

export type { TrackedSession, TrackerEntry };
