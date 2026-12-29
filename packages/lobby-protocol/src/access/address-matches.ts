/* @layer protocol @kind logic */
import { PREFIX_DIGITS } from './access.constants';
import { parseAddress } from './parse-address';

const prefixOf = (text: string | undefined, bits: number): number | null => {
  if (text === undefined) return bits;
  if (!PREFIX_DIGITS.test(text)) return null;
  const prefix = Number(text);
  return prefix <= bits ? prefix : null;
};

const sameBits = (left: number[], right: number[], prefix: number): boolean => {
  for (let bit = 0; bit < prefix; bit += 1) {
    const index = bit >> 3;
    const mask = 0x80 >> (bit & 7);
    if (((left[index] ?? 0) & mask) !== ((right[index] ?? 0) & mask)) return false;
  }
  return true;
};

const addressMatches = (address: number[], entry: string): boolean => {
  const [base = '', prefixText, extra] = entry.split('/');
  if (extra !== undefined) return false;
  const range = parseAddress(base);
  if (range === null || range.length !== address.length) return false;
  const prefix = prefixOf(prefixText, range.length * 8);
  return prefix !== null && sameBits(address, range, prefix);
};

export { addressMatches };
