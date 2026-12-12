/* @layer core @kind logic */
import type { TrackerLocation, TrackerTable } from '@archipelia/model';
import { locationAreasOf } from '../areas';
import { areaNameOf } from './area-name-of';
import { OOT_GAME } from './area-name.constants';

const readableOf = (area: string | null | undefined, readable: boolean): string | null | undefined =>
  (readable && area ? areaNameOf(area) : area);

const regionsOf = (table: TrackerTable): Map<string, string | null> => {
  const games = new Map(table.slots.map(({ slot, game }) => [slot, game]));
  const bySlot = new Map<number, TrackerLocation[]>();
  table.locations.forEach((location) => bySlot.set(location.slot, [...(bySlot.get(location.slot) ?? []), location]));
  const regions = new Map<string, string | null>();
  bySlot.forEach((locations, slot) => {
    const generic = new Set(locations.map(({ region }) => region)).size <= 1;
    const areas = generic ? locationAreasOf(locations.map(({ name }) => name)) : null;
    const readable = games.get(slot) === OOT_GAME;
    locations.forEach(({ id, name, region }) => regions.set(`${slot}:${id}`, readableOf(areas?.get(name), readable) ?? region));
  });
  return regions;
};

export { regionsOf };
