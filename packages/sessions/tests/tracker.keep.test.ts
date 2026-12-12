/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { TrackerLogic, TrackerTable } from '@archipelia/model';
import { areaArtOf, countRows, filterRows, groupRows, itemArtOf, placeOf, seedOfLog, slotIdsOf, slotProgress, trackerFileOf, trackerRows } from '../src/tracker';
import { areaNameOf } from '../src/tracker/area-name-of';

const tableOf = (logic: TrackerLogic): TrackerTable => ({
  logic,
  detail: null,
  slots: [
    { slot: 1, name: 'Johnny', game: 'A Link to the Past', player: true },
    { slot: 2, name: 'Marie', game: 'Ocarina of Time', player: true },
  ],
  locations: [
    { slot: 1, id: 10, name: 'Link House', region: 'Light World', sphere: 1, item: 'Hookshot', receiver: 2, flags: 1 },
    { slot: 1, id: 11, name: 'Sanctuary', region: 'Light World', sphere: 2, item: 'Rupees', receiver: 1, flags: 0 },
    { slot: 2, id: 20, name: 'Links Pocket', region: null, sphere: null, item: 'Bomb Trap', receiver: 1, flags: 4 },
  ],
});

const CHECKED = [{ slot: 1, ids: [10] }];

const REACH = [{ slot: 1, ids: [11] }, { slot: 2, ids: [] }];

describe('tracker rows', { tags: ['critical'] }, () => {
  test('a ready table marks each location checked, available or locked', () => {
    const rows = trackerRows(tableOf('ready'), { checked: CHECKED, reach: REACH });
    expect(rows.map((row) => row.state)).toEqual(['checked', 'available', 'locked']);
    expect(rows[0]).toMatchObject({ finder: 'Johnny', receiver: 'Marie', own: false, itemType: 'progression' });
    expect(rows[2]?.itemType).toBe('trap');
  });

  test('without reach, or when the table did not match, locations are only checked or not', () => {
    const noReach = trackerRows(tableOf('ready'), { checked: CHECKED, reach: null });
    const mismatch = trackerRows(tableOf('mismatch'), { checked: CHECKED, reach: REACH });
    expect(noReach.map((row) => row.state)).toEqual(['checked', 'unchecked', 'unchecked']);
    expect(mismatch.map((row) => row.state)).toEqual(['checked', 'unchecked', 'unchecked']);
  });

  test('filters and counts follow the states', () => {
    const rows = trackerRows(tableOf('ready'), { checked: CHECKED, reach: REACH });
    expect(filterRows(rows, 'available').map((row) => row.location)).toEqual(['Sanctuary']);
    expect(filterRows(rows, 'all')).toHaveLength(3);
    expect(countRows(rows)).toEqual({ total: 3, available: 1, locked: 1, checked: 1, unchecked: 0 });
  });

  test('groups by region, sphere in order, and player', () => {
    const rows = trackerRows(tableOf('ready'), { checked: CHECKED, reach: REACH });
    expect(groupRows(rows, 'region').map((bucket) => bucket.label)).toEqual(['Light World', 'No region']);
    expect(groupRows(rows, 'sphere').map((bucket) => bucket.label)).toEqual(['Sphere 1', 'Sphere 2', 'Out of logic']);
    expect(groupRows(rows, 'player').map((bucket) => [bucket.label, bucket.rows.length])).toEqual([['Johnny', 2], ['Marie', 1]]);
  });

  test('each player gets checked, available now and locked counts', () => {
    const table = tableOf('ready');
    const rows = trackerRows(table, { checked: CHECKED, reach: REACH });
    expect(slotProgress(table, rows, true)).toEqual([
      { slot: 1, name: 'Johnny', total: 2, checked: 1, available: 1, locked: 0 },
      { slot: 2, name: 'Marie', total: 1, checked: 0, available: 0, locked: 1 },
    ]);
    expect(slotProgress(table, rows, false)[0]).toMatchObject({ available: null, locked: null });
  });
});

describe('tracker inputs', { tags: ['critical'] }, () => {
  test('reads the generation seed from the log', () => {
    expect(seedOfLog('Generating for 2 players, 853 Seed 14622110782059206232 with plando: bosses')).toBe('14622110782059206232');
    expect(seedOfLog('Archipelago Version 0.6.8  -  Seed: 99')).toBe('99');
    expect(seedOfLog(null)).toBeUndefined();
  });

  test('names the cache after the room file', () => {
    expect(trackerFileOf('AP_85319976038728103877.zip')).toBe('AP_85319976038728103877_Tracker.json');
  });

  test('keeps only well formed slot ids from the renderer', () => {
    expect(slotIdsOf([{ slot: 1, ids: [1, 'x', 2.5, 3] }, { slot: 'a', ids: [] }, null])).toEqual([{ slot: 1, ids: [1, 3] }]);
    expect(slotIdsOf('nope')).toEqual([]);
  });
});

describe('tracker regions', { tags: ['critical'] }, () => {
  test('a slot with one generic region is grouped by the area of each location name', () => {
    const table: TrackerTable = {
      logic: 'unavailable',
      detail: null,
      slots: [{ slot: 1, name: 'Johnny', game: 'OOTRR', player: true }],
      locations: ['Deku Tree Map Chest', 'Deku Theater Skull Mask', 'DMC Chest', 'Morpha', 'Ice Cavern Map Chest', 'Ice Cavern Compass Chest', 'Pocket'].map((name, index) => (
        { slot: 1, id: index, name, region: 'Menu', sphere: null, item: 'Rupees', receiver: 1, flags: 0 }
      )),
    };
    const rows = trackerRows(table, { checked: [], reach: null });
    expect(rows.map((row) => row.region)).toEqual(['Deku Tree', 'Lost Woods', 'Death Mountain Crater', 'Water Temple', 'Ice Cavern', 'Ice Cavern', 'Menu']);
  });
});

describe('tracker names and pictures', { tags: ['critical'] }, () => {
  test('an item picks a picture by the start of a word, the specific before the general', () => {
    expect(itemArtOf('Boss Key (Forest Temple)')).toBe('boss-key');
    expect(itemArtOf('Small Key (Fire Temple)')).toBe('key');
    expect(itemArtOf('Bombchus (10)')).toBe('bomb');
    expect(itemArtOf('Fairy Slingshot')).toBe('slingshot');
    expect(itemArtOf('Progressive Bow')).toBe('bow');
    expect(itemArtOf('Rainbow Bridge')).toBe('chest');
    expect(itemArtOf('Hover Boots')).toBe('boots');
  });

  test('rupees pick a gem by amount', () => {
    expect(['Rupee (1)', 'Rupees (5)', 'Rupees (20)', 'Rupees (50)', 'Rupees (100)', 'Rupees (200)', 'Rupees (500)'].map(itemArtOf)).toEqual([
      'gem', 'gem-blue', 'gem-red', 'gem-purple', 'gem-silver', 'gem-gold', 'gem-gold',
    ]);
  });

  test('an area picks a picture, the temples first', () => {
    expect(areaArtOf('Forest Temple')).toBe('forest');
    expect(areaArtOf('Fire Temple')).toBe('volcano');
    expect(areaArtOf('Ice Cavern')).toBe('ice');
    expect(areaArtOf('Temple of Time')).toBe('temple');
    expect(areaArtOf('Dodongos Cavern')).toBe('dungeon');
  });

  test('short Ocarina of Time areas read in full and other names stay', () => {
    expect(areaNameOf('DMC')).toBe('Death Mountain Crater');
    expect(areaNameOf('Queen')).toBe('Deku Tree');
    expect(areaNameOf('Light World')).toBe('Light World');
  });

  test('a place drops its area prefix and is never empty', () => {
    expect(placeOf('Deku Tree Map Chest', 'Deku Tree')).toBe('Map Chest');
    expect(placeOf('KF Kokiri Sword Chest', 'Kokiri Forest')).toBe('Kokiri Sword Chest');
    expect(placeOf('Link House - Chest', 'Link House')).toBe('Chest');
    expect(placeOf('Sanctuary', 'Sanctuary')).toBe('Sanctuary');
    expect(placeOf('Song from Impa', null)).toBe('Song from Impa');
  });
});
