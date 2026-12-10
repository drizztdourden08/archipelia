/* @layer core @kind logic */
import type { Core } from '../../core/core.type';
import type { AdminTools } from '../listener.type';

const adminTools = (core: Core): AdminTools => ({
  engine: {
    overview: () => core.engine.overview(),
    install: (choice) => core.engine.install(choice),
    switchTo: (id) => core.engine.switchTo(id),
    remove: (id) => core.engine.remove(id),
  },
  catalog: core.catalog,
  installed: () => core.installed(),
  watchJobs: core.watchJobs,
  roomLog: {
    lines: (sessionId) => core.sessions.logOf(sessionId),
    watch: (listener) => core.watchRoomLog(({ sessionId, line }) => listener(sessionId, line)),
  },
});

export { adminTools };
