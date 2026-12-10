/* @layer server @kind logic */
import { resolve } from 'node:path';
import { failAt } from './fail-at';

const readPlayersSection = (value: unknown, base: string): string[] => {
  if (!Array.isArray(value) || value.length === 0) return failAt('players', 'must be a list of player files or folders, with at least one.');
  return value.map((entry, index) => {
    if (typeof entry !== 'string' || entry.trim() === '') return failAt(`players[${index}]`, 'must be a path.');
    return resolve(base, entry.trim());
  });
};

export { readPlayersSection };
