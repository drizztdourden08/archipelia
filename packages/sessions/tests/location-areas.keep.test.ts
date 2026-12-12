/* @layer tests @kind test */
import { expect, test } from 'vitest';
import { locationAreasOf } from '../src/areas';

const LOCATIONS = [
  'KF Midos Top Left Chest',
  'KF Midos Top Right Chest',
  'KF Kokiri Sword Chest',
  'Deku Tree Map Chest',
  'Deku Tree Compass Chest',
  'Forest Temple First Room Chest',
  'Forest Temple Boss Key Chest',
  'Song from Impa',
  'Song from Impa',
  'Hyrule Castle - Map Chest',
  'Hyrule Castle - Boss',
];

test('K1 locations without a dash or colon fall into areas by the first words they share', { tags: ['critical'] }, () => {
  const areas = locationAreasOf(LOCATIONS);
  expect(areas.get('KF Kokiri Sword Chest')).toBe('KF');
  expect(areas.get('KF Midos Top Left Chest')).toBe('KF');
  expect(areas.get('Deku Tree Map Chest')).toBe('Deku Tree');
  expect(areas.get('Forest Temple Boss Key Chest')).toBe('Forest Temple');
  expect(areas.get('Hyrule Castle - Boss')).toBe('Hyrule Castle');
  expect(areas.get('Song from Impa')).toBeNull();
});

test('K2 one odd place does not shorten the name of a whole area', { tags: ['critical'] }, () => {
  const rooms = ['Map', 'Compass', 'Slingshot', 'Basement', 'Lobby'].map((room) => `Deku Tree ${room} Chest`);
  const areas = locationAreasOf([...rooms, 'Deku Theater Skull Mask']);
  expect(areas.get('Deku Tree Map Chest')).toBe('Deku Tree');
  expect(areas.get('Deku Theater Skull Mask')).toBe('Deku');
});
