/* @layer core @kind logic */
import type { TrackerRow } from './tracker.type';

const playerRows = (rows: readonly TrackerRow[], slot: number | null): TrackerRow[] =>
  (slot === null ? [...rows] : rows.filter((row) => row.slot === slot));

export { playerRows };
