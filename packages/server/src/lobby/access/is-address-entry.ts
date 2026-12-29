/* @layer core @kind logic */
import { isIP } from 'node:net';
import { PREFIX_BITS, PREFIX_DIGITS } from './access.constants';

const isAddressEntry = (entry: string): boolean => {
  const [base = '', prefix, extra] = entry.split('/');
  const bits = PREFIX_BITS[isIP(base)];
  if (bits === undefined || extra !== undefined) return false;
  return prefix === undefined || (PREFIX_DIGITS.test(prefix) && Number(prefix) <= bits);
};

export { isAddressEntry };
