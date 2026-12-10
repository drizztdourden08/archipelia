/* @layer core @kind logic */
import type { OptionDef } from '@archipelia/model';

const normalValue = (def: OptionDef, value: unknown): unknown => {
  if (typeof value !== 'string') return value;
  if (def.kind === 'toggle' && (value === 'true' || value === 'false')) return value === 'true';
  if (def.kind === 'named-range' && def.namedValues && value in def.namedValues) return def.namedValues[value];
  if ((def.kind === 'range' || def.kind === 'named-range') && value.trim() !== '' && Number.isInteger(Number(value))) return Number(value);
  return value;
};

export { normalValue };
