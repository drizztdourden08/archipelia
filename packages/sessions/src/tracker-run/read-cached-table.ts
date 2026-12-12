/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import type { DataFiles, TrackerTable } from '@archipelia/model';

const isTable = (value: unknown): value is TrackerTable =>
  isRecord(value) && typeof value.logic === 'string' && Array.isArray(value.slots) && Array.isArray(value.locations);

const readCachedTable = async (files: DataFiles, rel: string): Promise<TrackerTable | null> => {
  const value = await files.readJson<unknown>(rel, null).catch(() => null);
  return isTable(value) ? value : null;
};

export { readCachedTable };
