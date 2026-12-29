/* @layer protocol @kind logic */
import type { OptionDefinition } from '../messages/world.type';
import { SETUP_OPTION_TEXT_MAX } from '../protocol/play.constants';
import { isRecord } from '../validate/is-record';
import { apworldChoices } from './apworld-choices';
import type { ApworldOptionBase, ApworldOptionRow } from './apworld-option.type';

const rangeOf = (base: ApworldOptionBase, { range, default: value }: ApworldOptionRow): OptionDefinition | null => {
  if (!isRecord(range) || typeof range.min !== 'number' || typeof range.max !== 'number') return null;
  return { ...base, kind: 'range', min: range.min, max: range.max, default: Number(value) };
};

const typedOption = (base: ApworldOptionBase, row: ApworldOptionRow): OptionDefinition | null => {
  switch (row.type) {
    case 'toggle':
      return { ...base, kind: 'toggle', default: row.default === true };
    case 'choice':
      return { ...base, kind: 'choice', choices: apworldChoices(row.choices), default: String(row.default) };
    case 'range':
      return rangeOf(base, row);
    case 'text':
      return { ...base, kind: 'text', maxLength: SETUP_OPTION_TEXT_MAX, default: String(row.default) };
    case 'dict':
      return { ...base, kind: 'dict', default: isRecord(row.default) ? row.default : {} };
    default:
      return null;
  }
};

const apworldOption = (row: ApworldOptionRow): OptionDefinition | null => {
  const { key, displayName, description } = row;
  if (typeof key !== 'string') return null;
  const label = typeof displayName === 'string' ? displayName : key;
  return typedOption({ name: key, label, ...(typeof description === 'string' ? { description } : {}) }, row);
};

export { apworldOption };
