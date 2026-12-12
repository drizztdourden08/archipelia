/* @layer renderer-app @kind hook */
import type { Session, TrackerTable } from '@archipelia/model';
import { createSessionStore } from '@drizztdourden08/brock-react';
import type { RunsState } from './runs-store.type';
import { appApi } from '../ipc/app-api';
import { askReach } from './ask-reach';
import { readSavedOnce } from './read-saved-once';
import { MAX_LOG } from './runs-store.constants';

const upsert = (runs: Session[], session: Session) =>
  [session, ...runs.filter((run) => run.id !== session.id)].sort((a, b) => b.createdAt - a.createdAt);

const settledOr = (known: TrackerTable | undefined, table: TrackerTable) => (known && known.logic !== 'pending' ? known : table);

const useRunsStore = createSessionStore<RunsState>((set, get) => ({
  runs: [],
  loaded: false,
  failed: false,
  logs: {},
  trackers: {},
  reach: {},
  saved: {},
  askReach: (id, checked) => askReach(id, checked, (reach) => set((s) => ({ reach: { ...s.reach, [id]: reach } }))),
  load: async () => {
    try {
      set({ runs: await appApi().sessionsList(), loaded: true, failed: false });
    } catch (err) {
      set({ failed: true });
      throw err;
    }
  },
  stop: async (id) => { await appApi().sessionsStop(id); },
  cancel: (id) => appApi().sessionsCancel(id),
  command: (id, cmd) => appApi().sessionsCommand(id, cmd),
  loadLog: async (id) => {
    const lines = await appApi().sessionsLog(id);
    set((s) => ({ logs: { ...s.logs, [id]: lines } }));
  },
  loadTracker: async (id) => {
    const table = await appApi().sessionsTracker(id);
    set((s) => ({ trackers: { ...s.trackers, [id]: settledOr(s.trackers[id], table) } }));
  },
  loadSaved: async (id) => {
    const checks = await readSavedOnce(id);
    set((s) => ({ saved: { ...s.saved, [id]: checks } }));
  },
  remove: async (id) => {
    await appApi().sessionsRemove(id);
    await get().load();
  },
  apply: (event) => {
    if (event.type === 'session') set((s) => ({ runs: upsert(s.runs, event.session) }));
    if (event.type === 'tracker') set((s) => ({ trackers: { ...s.trackers, [event.sessionId]: event.table } }));
    if (event.type === 'log') {
      set((s) => ({ logs: { ...s.logs, [event.sessionId]: [...(s.logs[event.sessionId] ?? []), event.line].slice(-MAX_LOG) } }));
    }
  },
}));

export { useRunsStore };
