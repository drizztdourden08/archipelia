/* @layer protocol @kind logic */
import type { OptionChoice } from '../messages/world.type';
import { isRecord } from '../validate/is-record';

const apworldChoices = (raw: unknown): OptionChoice[] => {
  const rows: readonly unknown[] = Array.isArray(raw) ? raw : [];
  return rows.flatMap((row) => (isRecord(row) && typeof row.value === 'string' ? [{ value: row.value, label: row.value }] : []));
};

export { apworldChoices };
