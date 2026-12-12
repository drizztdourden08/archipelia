/* @layer core @kind logic */
import type { TrackerLocation, TrackerTable } from '@archipelia/model';
import { locationAreasOf } from '../areas';
import { ORIGIN_REGION } from './tracker.constants';

const regionsOf = (table: TrackerTable): Map<string, string | null> => {
  const bySlot = new Map<number, TrackerLocation[]>();
  table.locations.forEach((location) => bySlot.set(location.slot, [...(bySlot.get(location.slot) ?? []), location]));
  const regions = new Map<string, string | null>();
  bySlot.forEach((locations) => {
    const generic = new Set(locations.map(({ region }) => region)).size <= 1;
    const areas = generic ? locationAreasOf(locations.map(({ name }) => name)) : null;
    locations.forEach(({ slot, id, name, region }) => regions.set(`${slot}:${id}`, areas?.get(name) ?? (region === ORIGIN_REGION ? null : region)));
  });
  return regions;
};

export { regionsOf };
