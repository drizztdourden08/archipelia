/* @layer server @kind logic */
import type { SettingEntry } from '../commands/lobby/lobby-set.type';
import { settingReaders } from '../commands/lobby/setting-readers';
import { failAt } from './fail-at';

const SCALAR = new Set(['string', 'number', 'boolean']);

const readSetting = (key: string, path: string, value: unknown): SettingEntry[] => {
  if (!SCALAR.has(typeof value)) return failAt(path, 'must be a single value.');
  const read = settingReaders[key];
  if (!read) return failAt(path, 'is not a lobby setting.');
  try {
    return read(key, String(value));
  } catch (error) {
    return failAt(path, `is refused: ${(error as Error).message}`);
  }
};

export { readSetting };
