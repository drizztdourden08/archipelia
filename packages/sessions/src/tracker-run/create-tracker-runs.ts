/* @layer core @kind logic */
import type { TrackerSlotIds } from '@archipelia/model';
import type { ServiceDeps } from '../service/service-deps.type';
import { trackerFileOf } from '../tracker/tracker-file-of';
import { readCachedTable } from './read-cached-table';
import { startRunTracker } from './start-run-tracker';
import { MAX_TRACKERS, NO_OUTPUT } from './tracker-run.constants';
import type { TrackerEntry } from './tracker-run.type';

const createTrackerRuns = (deps: ServiceDeps) => {
  const entries = new Map<string, Promise<TrackerEntry>>();

  const begin = async (id: string): Promise<TrackerEntry> => {
    const session = await deps.runs.get(id);
    const output = session?.output;
    if (!session || !output) throw new Error(NO_OUTPUT);
    const cached = await readCachedTable(deps.files, `${id}/output/${trackerFileOf(output.zip)}`);
    if (cached?.logic === 'mismatch') return { table: cached, ready: Promise.resolve(false) };
    return startRunTracker(deps, { ...session, output }, cached?.logic === 'ready' ? cached : null);
  };

  const close = async (id: string) => {
    const entry = entries.get(id);
    entries.delete(id);
    await entry?.then((known) => known.handle?.stop()).catch(() => undefined);
  };

  const entryOf = (id: string) => {
    const known = entries.get(id);
    if (known) return known;
    [...entries.keys()].slice(0, Math.max(0, entries.size - MAX_TRACKERS + 1)).forEach((old) => void close(old));
    const started = begin(id);
    entries.set(id, started);
    started.catch(() => entries.delete(id));
    return started;
  };

  const open = async (id: string) => (await entryOf(id)).table;

  const reach = async (id: string, checked: readonly TrackerSlotIds[]): Promise<TrackerSlotIds[] | null> => {
    const entry = await entryOf(id).catch(() => undefined);
    if (!entry || !(await entry.ready) || !entry.handle) return null;
    return entry.handle.reach(checked).catch(() => null);
  };

  const closeAll = () => [...entries.keys()].forEach((id) => void close(id));

  return { close, closeAll, open, reach };
};

export { createTrackerRuns };
