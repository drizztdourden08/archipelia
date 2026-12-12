/* @layer core @kind logic */
import type { EngineRuntime, Session } from '@archipelia/model';
import { engineOfSession } from './engine-of-session';
import type { ServiceDeps } from '../service/service-deps.type';

const sessionRuntime = async (deps: ServiceDeps, session: Session): Promise<EngineRuntime> =>
  (await deps.runtimeFor?.(engineOfSession(session)).catch(() => undefined)) ?? deps.runtime();

export { sessionRuntime };
