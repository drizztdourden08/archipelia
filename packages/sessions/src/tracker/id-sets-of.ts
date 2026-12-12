/* @layer core @kind logic */
import type { TrackerSlotIds } from '@archipelia/model';

const idSetsOf = (list: readonly TrackerSlotIds[]): Map<number, Set<number>> => {
  const sets = new Map<number, Set<number>>();
  list.forEach(({ slot, ids }) => sets.set(slot, new Set([...(sets.get(slot) ?? []), ...ids])));
  return sets;
};

export { idSetsOf };
