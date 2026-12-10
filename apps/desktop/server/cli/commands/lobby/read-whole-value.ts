/* @layer server @kind logic */
import type { WholeRange } from './lobby-set.type';

const readWholeValue = (key: string, value: string, range: WholeRange): number => {
  const number = Number(value);
  if (value === '' || !Number.isInteger(number) || number < range.min || number > range.max) {
    throw new Error(`${key} must be a whole number from ${range.min} to ${range.max}.`);
  }
  return number;
};

export { readWholeValue };
