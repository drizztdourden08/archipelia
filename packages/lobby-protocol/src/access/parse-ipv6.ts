/* @layer protocol @kind logic */
import { HEX_GROUP, IPV6_GROUPS } from './access.constants';
import { parseIpv4 } from './parse-ipv4';

const tailGroups = (bytes: number[]): number[] => {
  const [a = 0, b = 0, c = 0, d = 0] = bytes;
  return [a * 256 + b, c * 256 + d];
};

const groupsOf = (text: string): number[] | null => {
  if (text === '') return [];
  const parts = text.split(':');
  const last = parts.at(-1) ?? '';
  const tail = last.includes('.') ? parseIpv4(last) : null;
  if (last.includes('.') && tail === null) return null;
  const hex = tail === null ? parts : parts.slice(0, -1);
  if (!hex.every((part) => HEX_GROUP.test(part))) return null;
  const groups = hex.map((part) => Number.parseInt(part, 16));
  return tail === null ? groups : [...groups, ...tailGroups(tail)];
};

const expand = (text: string): number[] | null => {
  const halves = text.split('::');
  if (halves.length > 2) return null;
  const head = groupsOf(halves[0] ?? '');
  const rest = halves.length === 2 ? groupsOf(halves[1] ?? '') : [];
  if (head === null || rest === null) return null;
  if (halves.length === 1) return head.length === IPV6_GROUPS ? head : null;
  const gap = IPV6_GROUPS - head.length - rest.length;
  return gap < 1 ? null : [...head, ...new Array<number>(gap).fill(0), ...rest];
};

const parseIpv6 = (text: string): number[] | null => {
  const groups = expand(text.split('%')[0] ?? '');
  return groups === null ? null : groups.flatMap((group) => [group >> 8, group & 0xff]);
};

export { parseIpv6 };
