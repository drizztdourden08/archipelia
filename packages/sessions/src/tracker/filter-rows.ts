/* @layer core @kind logic */
import type { TrackerFilter, TrackerRow } from './tracker.type';

const filterRows = (rows: readonly TrackerRow[], filter: TrackerFilter): TrackerRow[] =>
  (filter === 'all' ? [...rows] : rows.filter((row) => row.state === filter));

export { filterRows };
