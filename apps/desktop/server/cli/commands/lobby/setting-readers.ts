/* @layer server @kind logic */
import { RELEASE_MODES, REMAINING_MODES } from '@archipelia/model';
import { ADMISSION_WORDS, RANGES } from './lobby-set.constants';
import type { SettingEntry, SettingReader, WholeRange } from './lobby-set.type';
import { readChoiceValue } from './read-choice-value';
import { readFlagValue } from './read-flag-value';
import { readGamesValue } from './read-games-value';
import { readRoomValue } from './read-room-value';
import { readTextValue } from './read-text-value';
import { readWholeValue } from './read-whole-value';

const one = (path: readonly string[], value: unknown): SettingEntry[] => [{ path, value }];

const flag = (path: readonly string[]): SettingReader => (key, value) => one(path, readFlagValue(key, value));

const whole = (path: readonly string[], range: WholeRange): SettingReader => (key, value) => one(path, readWholeValue(key, value, range));

const choice = (path: readonly string[], choices: readonly string[]): SettingReader => (key, value) => one(path, readChoiceValue(key, value, choices));

const admission: SettingReader = (key, value) => {
  const word = value.toLowerCase();
  if (!Object.hasOwn(ADMISSION_WORDS, word)) throw new Error(`${key} must be one of open, approval, invite.`);
  return ADMISSION_WORDS[word] ?? [];
};

const settingReaders: Record<string, SettingReader> = {
  name: (key, value) => one(['name'], readTextValue(key, value)),
  openSeats: whole(['openSeats'], RANGES.openSeats),
  seats: whole(['openSeats'], RANGES.openSeats),
  admission,
  allowUnlisted: flag(['options', 'allowUnlisted']),
  allowedGames: (key, value) => one(['options', 'allowedGames'], readGamesValue(key, value)),
  listed: flag(['options', 'listed']),
  maxSlots: whole(['options', 'maxSlots'], RANGES.maxSlots),
  room: (key, value) => one(['options', 'room'], readRoomValue(key, value)),
  spoiler: whole(['options', 'generator', 'spoiler'], RANGES.spoiler),
  race: flag(['options', 'generator', 'race']),
  progressionBalancing: flag(['options', 'generator', 'progressionBalancing']),
  hintCost: whole(['options', 'server', 'hintCost'], RANGES.hintCost),
  releaseMode: choice(['options', 'server', 'releaseMode'], RELEASE_MODES),
  collectMode: choice(['options', 'server', 'collectMode'], RELEASE_MODES),
  remainingMode: choice(['options', 'server', 'remainingMode'], REMAINING_MODES),
  autoShutdownMinutes: whole(['options', 'server', 'autoShutdownMinutes'], RANGES.autoShutdownMinutes),
};

export { settingReaders };
