/* @layer core @kind logic */
import type { Session } from '@archipelia/model';
import { sessionRuntime } from '../engine/session-runtime';
import type { ServiceDeps } from '../service/service-deps.type';
import type { TrackerEngine } from './tracker-run.type';

const trackerEngineOf = async (deps: ServiceDeps, session: Session): Promise<TrackerEngine> => {
  const runtime = await sessionRuntime(deps, session);
  if (!session.lobbyId) return { runtime, complete: true };
  const own = await deps.lobbyEngine?.(session.lobbyId, runtime).catch(() => undefined);
  return own ? { ...own, complete: true } : { runtime, complete: false };
};

export { trackerEngineOf };
