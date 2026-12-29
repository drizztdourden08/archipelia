/* @layer protocol @kind logic */
import type { OptionDefinition } from '../messages/world.type';
import { isRecord } from '../validate/is-record';
import { apworldOption } from './apworld-option';

const apworldOptions = (file: unknown): OptionDefinition[] | null => {
  if (!Array.isArray(file)) return null;
  const rows: readonly unknown[] = file;
  return rows.flatMap((row) => {
    const option = isRecord(row) ? apworldOption(row) : null;
    return option ? [option] : [];
  });
};

export { apworldOptions };
