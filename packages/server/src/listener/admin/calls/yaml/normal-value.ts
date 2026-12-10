/* @layer core @kind logic */
import type { OptionDef } from '@archipelia/model';

const isNumeric = (value: string): boolean => value.trim() !== '' && Number.isInteger(Number(value));

const namedNumber = (def: OptionDef, value: string): unknown => {
  if (def.namedValues && value in def.namedValues) return def.namedValues[value];
  return isNumeric(value) ? Number(value) : value;
};

const normalValue = (def: OptionDef, value: unknown): unknown => {
  if (typeof value !== 'string') return value;
  if (def.kind === 'toggle') return value === 'true' || value === 'false' ? value === 'true' : value;
  if (def.kind === 'named-range') return namedNumber(def, value);
  if (def.kind === 'range' && isNumeric(value)) return Number(value);
  return value;
};

export { normalValue };
