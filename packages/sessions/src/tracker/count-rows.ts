/* @layer core @kind logic */
import type { TrackerCounts, TrackerRow } from './tracker.type';

const countRows = (rows: readonly TrackerRow[]): TrackerCounts => {
  const counts: TrackerCounts = { total: rows.length, available: 0, locked: 0, checked: 0, unchecked: 0 };
  rows.forEach((row) => { counts[row.state] += 1; });
  return counts;
};

export { countRows };
