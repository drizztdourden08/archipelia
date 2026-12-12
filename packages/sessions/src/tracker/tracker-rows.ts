/* @layer core @kind logic */
import type { TrackerLocation, TrackerTable } from '@archipelia/model';
import { classOfFlags } from '../spoiler/class-of-flags';
import { regionsOf } from './regions-of';
import { idSetsOf } from './id-sets-of';
import type { TrackerRoom, TrackerRow, TrackerState } from './tracker.type';

type IdSets = Map<number, Set<number>>;

const stateOf = (location: TrackerLocation, checked: IdSets, reach: IdSets | null): TrackerState => {
  if (checked.get(location.slot)?.has(location.id)) return 'checked';
  if (!reach) return 'unchecked';
  return reach.get(location.slot)?.has(location.id) ? 'available' : 'locked';
};

const trackerRows = (table: TrackerTable, room: TrackerRoom): TrackerRow[] => {
  const names = new Map(table.slots.map(({ slot, name }) => [slot, name]));
  const nameOf = (slot: number) => names.get(slot) ?? `Slot ${slot}`;
  const checked = idSetsOf(room.checked);
  const reach = table.logic === 'ready' && room.reach ? idSetsOf(room.reach) : null;
  const regions = regionsOf(table);
  return table.locations.map((location) => ({
    key: `${location.slot}:${location.id}`,
    slot: location.slot,
    finder: nameOf(location.slot),
    location: location.name,
    region: regions.get(`${location.slot}:${location.id}`) ?? location.region,
    sphere: location.sphere,
    item: location.item,
    receiver: nameOf(location.receiver),
    own: location.receiver === location.slot,
    itemType: classOfFlags(location.flags),
    state: stateOf(location, checked, reach),
  }));
};

export { trackerRows };
