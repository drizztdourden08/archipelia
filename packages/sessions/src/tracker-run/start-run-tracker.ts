/* @layer core @kind logic */
import { startTracker } from '@archipelia/engine';
import type { TrackerTable } from '@archipelia/model';
import { engineOfSession } from '../engine/engine-of-session';
import type { ServiceDeps } from '../service/service-deps.type';
import { trackerFileOf } from '../tracker/tracker-file-of';
import { regenerateOf } from './regenerate-of';
import { NOT_READ, TRACKER_LOG, TRACKER_LOG_LINES } from './tracker-run.constants';
import type { TrackedSession, TrackerEntry } from './tracker-run.type';

const runtimeOf = async (deps: ServiceDeps, session: TrackedSession) =>
  (await deps.runtimeFor?.(engineOfSession(session)).catch(() => undefined)) ?? deps.runtime();

const startRunTracker = async (deps: ServiceDeps, session: TrackedSession, cached: TrackerTable | null): Promise<TrackerEntry> => {
  const { files, emit } = deps;
  const lines: string[] = [];
  let markReady: (ready: boolean) => void = () => undefined;
  const entry: TrackerEntry = { table: cached ?? { logic: 'pending', detail: null, slots: [], locations: [] }, ready: new Promise((resolve) => { markReady = resolve; }) };
  const settle = async (table: TrackerTable) => {
    entry.table = table;
    markReady(table.logic === 'ready');
    emit({ type: 'tracker', sessionId: session.id, table });
    await files.writeText(`${session.id}/${TRACKER_LOG}`, lines.join('\n')).catch(() => undefined);
    if (table.logic !== 'failed') await files.writeJson(`${session.id}/output/${trackerFileOf(session.output.zip)}`, table).catch(() => undefined);
  };
  let settled = false;
  return new Promise<TrackerEntry>((resolve, reject) => {
    const onTable = (table: TrackerTable) => {
      if (table.logic !== 'pending') {
        settled = true;
        void settle(table).finally(() => resolve(entry));
      } else if (!cached) {
        entry.table = table;
        resolve(entry);
      }
    };
    const onExit = () => {
      markReady(false);
      if (settled) return;
      if (!entry.table.slots.length) reject(new Error(NOT_READ));
      else void settle({ ...entry.table, logic: 'failed', detail: NOT_READ });
    };
    const onLine = (line: string) => {
      lines.push(line);
      if (lines.length > TRACKER_LOG_LINES) lines.shift();
    };
    const launch = async () => {
      const regenerate = await regenerateOf(deps, session);
      entry.handle = await startTracker(await runtimeOf(deps, session), { zip: files.path(`${session.id}/output/${session.output.zip}`), regenerate, onTable, onExit, onLine });
      if (cached) resolve(entry);
    };
    launch().catch(reject);
  });
};

export { startRunTracker };
