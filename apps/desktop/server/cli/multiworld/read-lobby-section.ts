/* @layer server @kind logic */
import type { SettingEntry } from '../commands/lobby/lobby-set.type';
import { failAt } from './fail-at';
import { LOBBY_KEYS } from './multiworld.constants';
import { readRecord } from './read-record';
import { readSetting } from './read-setting';

const readLobbySection = (value: unknown): { name: string; entries: SettingEntry[] } => {
  if (value === undefined) return failAt('lobby', 'is required. Give it a name.');
  const section = readRecord(value, 'lobby', LOBBY_KEYS);
  if (section.name === undefined) return failAt('lobby.name', 'is required.');
  const entries = LOBBY_KEYS.filter((key) => section[key] !== undefined).flatMap((key) => readSetting(key, `lobby.${key}`, section[key]));
  return { name: String(section.name).trim(), entries };
};

export { readLobbySection };
