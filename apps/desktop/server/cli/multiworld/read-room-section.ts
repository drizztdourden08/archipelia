/* @layer server @kind logic */
import type { SettingEntry } from '../commands/lobby/lobby-set.type';
import { readSetting } from './read-setting';

const readRoomSection = (value: unknown): SettingEntry[] => (value === undefined ? [] : readSetting('room', 'room', value));

export { readRoomSection };
