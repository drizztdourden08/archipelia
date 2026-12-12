/* @layer core @kind logic */
import type { TrackerRow } from './tracker.type';

const matches = (row: TrackerRow, words: readonly string[]): boolean => {
  const text = [row.item, row.location, row.region ?? '', row.finder, row.receiver].join('\n').toLowerCase();
  return words.every((word) => text.includes(word));
};

const searchRows = (rows: readonly TrackerRow[], query: string): TrackerRow[] => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.length === 0 ? [...rows] : rows.filter((row) => matches(row, words));
};

export { searchRows };
