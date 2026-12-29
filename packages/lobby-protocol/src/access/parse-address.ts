/* @layer protocol @kind logic */
import { V4_MAPPED_HEAD } from './access.constants';
import { parseIpv4 } from './parse-ipv4';
import { parseIpv6 } from './parse-ipv6';

const isMapped = (bytes: number[]): boolean => V4_MAPPED_HEAD.every((byte, index) => bytes[index] === byte);

const parseAddress = (text: string): number[] | null => {
  const trimmed = text.trim();
  if (!trimmed.includes(':')) return parseIpv4(trimmed);
  const bytes = parseIpv6(trimmed.replace(/^\[|\]$/g, ''));
  if (bytes === null) return null;
  return isMapped(bytes) ? bytes.slice(V4_MAPPED_HEAD.length) : bytes;
};

export { parseAddress };
