/* @layer core @kind logic */
import type { TrackerTable } from '@archipelia/model';
import type { SlotProgress, TrackerRow } from './tracker.type';

const progressOf = (slot: number, name: string, rows: readonly TrackerRow[], known: boolean): SlotProgress => {
  const own = rows.filter((row) => row.slot === slot);
  const count = (state: TrackerRow['state']) => own.filter((row) => row.state === state).length;
  return {
    slot, name, total: own.length, checked: count('checked'),
    available: known ? count('available') : null,
    locked: known ? count('locked') : null,
  };
};

const slotProgress = (table: TrackerTable, rows: readonly TrackerRow[], known: boolean): SlotProgress[] =>
  table.slots.filter(({ player }) => player).map(({ slot, name }) => progressOf(slot, name, rows, known));

export { slotProgress };
