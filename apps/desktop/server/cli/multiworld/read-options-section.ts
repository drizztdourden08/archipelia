/* @layer server @kind logic */
import type { SettingEntry } from '../commands/lobby/lobby-set.type';
import { OPTION_KEYS, SPOILER_WORDS } from './multiworld.constants';
import { readRecord } from './read-record';
import { readSetting } from './read-setting';

const valueOf = (key: string, value: unknown): unknown => (key === 'spoiler' && typeof value === 'boolean' ? SPOILER_WORDS[String(value)] : value);

const readOptionsSection = (value: unknown): SettingEntry[] => {
  if (value === undefined) return [];
  const section = readRecord(value, 'options', OPTION_KEYS);
  return OPTION_KEYS.filter((key) => section[key] !== undefined).flatMap((key) => readSetting(key, `options.${key}`, valueOf(key, section[key])));
};

export { readOptionsSection };
