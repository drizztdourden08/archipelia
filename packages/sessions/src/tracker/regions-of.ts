/* @layer core @kind logic */
import type { TrackerLocation, TrackerTable } from '@archipelia/model';
import { locationAreasOf } from '../areas';
import { OOT_GAMES } from './area-name.constants';
import { ootAreaOf } from './oot-area-of';

const regionsOf = (table: TrackerTable): Map<string, string | null> => {
  const games = new Map(table.slots.map(({ slot, game }) => [slot, game]));
  const bySlot = new Map<number, TrackerLocation[]>();
  table.locations.forEach((location) => bySlot.set(location.slot, [...(bySlot.get(location.slot) ?? []), location]));
  const regions = new Map<string, string | null>();
  bySlot.forEach((locations, slot) => {
    const generic = new Set(locations.map(({ region }) => region)).size <= 1;
    const areas = generic ? locationAreasOf(locations.map(({ name }) => name)) : null;
    const readable = OOT_GAMES.has(games.get(slot) ?? '');
    locations.forEach(({ id, name, region }) => {
      const area = areas?.get(name) ?? null;
      regions.set(`${slot}:${id}`, (areas && readable ? ootAreaOf(name, area) : area) ?? region);
    });
  });
  return regions;
};

export { regionsOf };
