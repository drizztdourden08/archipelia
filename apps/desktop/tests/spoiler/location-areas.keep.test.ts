/* @layer tests @kind test */
import { expect, test } from 'vitest';
import { restOf } from '../../src/views/SpoilerWidget/behavior/rest-of';

test('K1 a row in an area shows the rest of the name after the area', { tags: ['critical'] }, () => {
  expect(restOf('KF Midos Top Left Chest', 'KF')).toBe('Midos Top Left Chest');
  expect(restOf('Hyrule Castle - Map Chest', 'Hyrule Castle')).toBe('Map Chest');
  expect(restOf('Song from Impa', null)).toBe('Song from Impa');
});
