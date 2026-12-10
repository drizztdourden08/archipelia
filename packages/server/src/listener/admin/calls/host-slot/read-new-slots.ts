/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import type { SlotRequest } from './host-slot.type';

const field = (value: Record<string, unknown>, key: string): string => {
  const text = value[key];
  if (typeof text !== 'string' || text.trim() === '') throw new Error(`each slot needs ${key}`);
  return text;
};

const readNewSlots = (values: unknown[]): SlotRequest[] => {
  if (values.length === 0) throw new Error('the request needs at least one slot');
  const slots = values.map((value) => {
    if (!isRecord(value)) throw new Error('each slot needs name, game and yaml');
    return { name: field(value, 'name').trim(), game: field(value, 'game'), yaml: field(value, 'yaml') };
  });
  const names = slots.map((slot) => slot.name);
  const twice = names.find((name, index) => names.indexOf(name) !== index);
  if (twice) throw new Error(`the slot name ${twice} is used twice in the request`);
  return slots;
};

export { readNewSlots };
