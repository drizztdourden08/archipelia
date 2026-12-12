/* @layer renderer-app @kind logic */
import type { SavedChecks } from '@archipelia/model';
import { appApi } from '../ipc/app-api';

const reading = new Map<string, Promise<SavedChecks[]>>();

const readSavedOnce = (id: string): Promise<SavedChecks[]> => {
  const started = reading.get(id);
  if (started) return started;
  const read = appApi().sessionsSavedChecks(id).finally(() => reading.delete(id));
  reading.set(id, read);
  return read;
};

export { readSavedOnce };
