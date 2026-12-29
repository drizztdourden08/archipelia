/* @layer core @kind logic */
import type { LobbySetupRecord } from '@archipelia/model';
import { DIGITS_ONLY, RACE_SEED_MAX } from './race-rooms.constants';

const textSeed = (text: string): number =>
  [...text].reduce((hash, char) => (hash * 31 + (char.codePointAt(0) ?? 0)) % RACE_SEED_MAX, 7);

const raceSeed = ({ seed }: LobbySetupRecord, random: () => number): number => {
  const text = seed?.trim() ?? '';
  if (text === '') return Math.floor(random() * RACE_SEED_MAX);
  return DIGITS_ONLY.test(text) ? Number(text) % RACE_SEED_MAX : textSeed(text);
};

export { raceSeed };
