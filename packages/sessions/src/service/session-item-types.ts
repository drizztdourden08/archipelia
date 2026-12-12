/* @layer core @kind logic */
import type { ServiceDeps } from './service-deps.type';
import { ensureItemTypes } from '../item-types/ensure-item-types';
import { sessionRuntime } from '../engine/session-runtime';

const sessionItemTypes = (deps: ServiceDeps) => async (id: string) => {
  const session = await deps.runs.get(id);
  if (!session?.output) return false;
  return ensureItemTypes(deps, id, session.output, await sessionRuntime(deps, session));
};

export { sessionItemTypes };
