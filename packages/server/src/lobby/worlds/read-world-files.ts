/* @layer core @kind logic */
import { WORLD_FILE } from '@drizztdourden08/archipelia-lobby-protocol';
import type { DataFiles } from '@archipelia/model';

const readWorldFiles = (files: DataFiles) => async (): Promise<unknown[]> => {
  const entries = await files.list().catch(() => []);
  const folders = entries.filter((entry) => entry.isDirectory);
  const declared = await Promise.all(folders.map((entry) => files.readJson<unknown>(`${entry.name}/${WORLD_FILE}`, null).catch(() => null)));
  return declared.filter((value) => value !== null);
};

export { readWorldFiles };
