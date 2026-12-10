/* @layer server @kind logic */
import type { AvailableRow, GameRow, Official } from './games.type';

const availableRows = (installed: readonly GameRow[], entries: readonly Official[]): AvailableRow[] => {
  const have = new Set(installed.map((row) => row.apworld));
  const offered = entries
    .filter((entry) => entry.source === 'official' && !have.has(entry.apworld))
    .map((entry): AvailableRow => ({ apworld: entry.apworld, game: entry.game, version: '', source: 'official', installed: false }));
  return [...installed.map((row): AvailableRow => ({ ...row, installed: true })), ...offered];
};

export { availableRows };
