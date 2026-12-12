/* @layer core @kind logic */
import { readSavedChecks } from '@archipelia/engine';
import type { SavedChecks, Session } from '@archipelia/model';
import { sessionRuntime } from '../engine/session-runtime';
import type { ServiceDeps } from '../service/service-deps.type';
import { SAVE_SUFFIX, ZIP_SUFFIX } from './saved-checks.constants';

const readRunChecks = (deps: ServiceDeps) => async (session: Session): Promise<SavedChecks[]> => {
  if (!session.output || session.snapshot.host.kind !== 'local') return [];
  const save = `${session.id}/output/${session.output.zip.replace(ZIP_SUFFIX, SAVE_SUFFIX)}`;
  if (!(await deps.files.exists(save))) return [];
  return readSavedChecks(await sessionRuntime(deps, session), deps.files.path(save)).catch(() => []);
};

export { readRunChecks };
