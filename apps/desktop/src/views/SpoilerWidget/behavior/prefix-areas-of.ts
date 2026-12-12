/* @layer renderer-app @kind logic */
import { SHARED_AREA } from '../SpoilerWidget.constants';

const sharedLength = (members: readonly (readonly string[])[]): number => {
  const first = members[0] ?? [];
  const limit = Math.min(...members.map((words) => words.length)) - 1;
  let size = 1;
  while (size < limit && members.every((words) => words[size] === first[size])) size += 1;
  return size;
};

const prefixAreasOf = (locations: Iterable<string>): Map<string, string> => {
  const byHead = new Map<string, string[][]>();
  new Set(locations).forEach((location) => {
    const words = location.split(' ');
    const head = words[0];
    if (words.length < 2 || !head) return;
    byHead.set(head, [...(byHead.get(head) ?? []), words]);
  });
  const areas = new Map<string, string>();
  byHead.forEach((members) => {
    if (members.length < SHARED_AREA) return;
    const area = (members[0] ?? []).slice(0, sharedLength(members)).join(' ');
    members.forEach((words) => areas.set(words.join(' '), area));
  });
  return areas;
};

export { prefixAreasOf };
