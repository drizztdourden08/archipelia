/* @layer server @kind logic */
import { FILE_KINDS } from './files.constants';
import type { OutputEntry } from './files.type';

const pickOutput = (entries: readonly OutputEntry[], kind: string, slot: string | undefined): OutputEntry => {
  const wanted = FILE_KINDS[kind];
  if (!wanted) throw new Error(`Unknown file kind "${kind}". Use one of: ${Object.keys(FILE_KINDS).join(', ')}.`);
  if (wanted === 'slot' && !slot) throw new Error('Name the slot: files get <lobby> slot <slot name>. The slots are in files list.');
  const match = entries.find((entry) => entry.kind === wanted && (wanted !== 'slot' || entry.slot === slot));
  if (!match) throw new Error(`The lobby has no ${kind} file${wanted === 'slot' ? ` for the slot ${slot}` : ''}. See files list.`);
  return match;
};

export { pickOutput };
