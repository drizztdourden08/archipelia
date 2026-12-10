/* @layer server @kind logic */
import { resolve } from 'node:path';
import { failAt } from './fail-at';
import { keyPath } from './key-path';
import { GAME_KEYS } from './multiworld.constants';
import type { GameWish } from './multiworld.type';
import { readRecord } from './read-record';

const textAt = (path: string, value: unknown): string => {
  if (typeof value !== 'string' || value.trim() === '') return failAt(path, 'must be text.');
  return value.trim();
};

const readGame = (value: unknown, path: string, base: string): GameWish => {
  const game = readRecord(value, path, GAME_KEYS);
  if ((game.apworld === undefined) === (game.file === undefined)) return failAt(path, 'needs exactly one of apworld or file.');
  if (game.file !== undefined) {
    if (game.version !== undefined) return failAt(keyPath(path, 'version'), 'goes with apworld, not with file.');
    return { kind: 'file', path: resolve(base, textAt(keyPath(path, 'file'), game.file)) };
  }
  const apworld = textAt(keyPath(path, 'apworld'), game.apworld);
  return game.version === undefined ? { kind: 'catalog', apworld } : { kind: 'catalog', apworld, version: String(game.version) };
};

const readGamesSection = (value: unknown, base: string): GameWish[] => {
  if (value === undefined) return [];
  if (!Array.isArray(value)) return failAt('games', 'must be a list.');
  return value.map((entry, index) => readGame(entry, `games[${index}]`, base));
};

export { readGamesSection };
