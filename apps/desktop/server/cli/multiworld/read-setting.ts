/* @layer server @kind logic */
import type { SettingEntry } from '../commands/lobby/lobby-set.type';
import { settingReaders } from '../commands/lobby/setting-readers';
import { failAt } from './fail-at';
import { SCALAR_TYPES } from './multiworld.constants';

const readSetting = (key: string, path: string, value: unknown): SettingEntry[] => {
  if (!SCALAR_TYPES.has(typeof value)) return failAt(path, 'must be a single value.');
  const read = settingReaders[key];
  if (!read) return failAt(path, 'is not a lobby setting.');
  try {
    return read(key, String(value));
  } catch (error) {
    return failAt(path, `is refused: ${(error as Error).message}`);
  }
};

export { readSetting };
