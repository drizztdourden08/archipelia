/* @layer tests @kind test */
import { expect, test } from 'vitest';
import { parseSpoiler } from '../src/spoiler';
import { OOT_PAIR } from './spoiler-oot-fixture';

test('K1 a two player Ocarina of Time spoiler keeps item names with brackets and splits finder and receiver', { tags: ['critical'] }, () => {
  const log = parseSpoiler(OOT_PAIR);
  expect(log.players.map((player) => [player.slot, player.name, player.game])).toEqual([[1, 'Link', 'Ocarina of Time'], [2, 'Zelda', 'Ocarina of Time']]);
  expect(log.placements.map(({ location, finder, item, receiver }) => [location, finder, item, receiver])).toEqual([
    ['KF Midos Top Left Chest', 'Link', 'Rupees (5)', 'Zelda'],
    ['KF Midos Top Right Chest', 'Link', 'Small Key (Forest Temple)', 'Link'],
    ['Deku Tree Map Chest', 'Zelda', 'Kokiri Sword', 'Link'],
    ['Song from Impa', 'Zelda', 'Zeldas Lullaby', 'Zelda'],
  ]);
  expect(log.unparsed).toEqual([]);
});

test('K2 the playthrough marks the right world, and arrows inside entrance names stay in the name', { tags: ['critical'] }, () => {
  const log = parseSpoiler(OOT_PAIR);
  expect(log.spheres.map((sphere) => [sphere.index, sphere.placements.length])).toEqual([[0, 0], [1, 1]]);
  expect(log.placements.find((placement) => placement.finder === 'Zelda' && placement.location === 'Deku Tree Map Chest')).toMatchObject({ sphere: 1, required: true });
  expect(log.entrances).toEqual([
    { player: 'Link', entrance: 'KF Links House -> Kokiri Forest', exit: 'Kakariko Village -> Kak Impas House', direction: '=>' },
    { player: 'Zelda', entrance: 'Kokiri Forest -> KF Links House', exit: 'Kak Windmill -> Kakariko Village', direction: '<=>' },
  ]);
});

test('K3 the sections a world writes, such as shop prices, stay as sections for the view', { tags: ['critical'] }, () => {
  const { sections } = parseSpoiler(OOT_PAIR);
  expect(sections.map((section) => section.title)).toEqual(['Shop Prices (Link)', 'Shop Prices (Zelda)']);
  expect(sections[1]?.lines).toEqual(['KF Shop Item 1: 35 Rupees']);
});
