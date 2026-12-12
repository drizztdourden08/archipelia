/* @layer core @kind logic */
import { SHARED_AREA } from './areas.constants';
import { mainGroupsOf } from './main-groups-of';
import { sharedLength } from './shared-length';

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
    mainGroupsOf(members).forEach((group) => {
      const size = group.length < SHARED_AREA ? 1 : sharedLength(group);
      group.forEach((words) => areas.set(words.join(' '), words.slice(0, size).join(' ')));
    });
  });
  return areas;
};

export { prefixAreasOf };
