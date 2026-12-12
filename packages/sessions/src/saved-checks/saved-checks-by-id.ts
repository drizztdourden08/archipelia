/* @layer core @kind logic */
import type { SavedChecks } from '@archipelia/model';
import type { ServiceDeps } from '../service/service-deps.type';
import { readRunChecks } from './read-run-checks';

const savedChecksById = (deps: ServiceDeps) => async (id: string): Promise<SavedChecks[]> => {
  const session = await deps.runs.get(id);
  return session ? readRunChecks(deps)(session) : [];
};

export { savedChecksById };
