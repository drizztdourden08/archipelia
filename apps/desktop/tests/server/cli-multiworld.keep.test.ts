/* @layer tests @kind test */
import { join, resolve } from 'node:path';
import { describe, expect, test } from 'vitest';
import { parseMultiworld } from '../../server/cli/multiworld/parse-multiworld';

const BASE = resolve('/farm/worlds');

const valid = {
  lobby: { name: 'Friday', admission: 'approval', seats: 2 },
  engine: '0.6.8',
  games: [{ apworld: 'zelda', version: '1.2.0' }, { file: 'custom/mine.apworld' }],
  players: ['players', 'solo.yaml'],
  options: { spoiler: true, race: false, hintCost: 20, releaseMode: 'goal', progressionBalancing: true },
  room: 'local:38281',
};

describe('K4 the multiworld file', { tags: ['critical'] }, () => {
  test('reads a valid file into lobby settings, games and players', () => {
    const multiworld = parseMultiworld(valid, BASE);
    expect(multiworld.name).toBe('Friday');
    expect(multiworld.engine).toBe('0.6.8');
    expect(multiworld.settings).toEqual({
      name: 'Friday',
      openSeats: 2,
      options: {
        admission: 'host-approval',
        generator: { spoiler: 3, race: false, progressionBalancing: true },
        server: { hintCost: 20, releaseMode: 'goal' },
        room: { kind: 'local', port: 38281 },
      },
    });
    expect(multiworld.games).toEqual([{ kind: 'catalog', apworld: 'zelda', version: '1.2.0' }, { kind: 'file', path: join(BASE, 'custom', 'mine.apworld') }]);
  });

  test('resolves player and game paths against the folder of the file', () => {
    expect(parseMultiworld(valid, BASE).players).toEqual([join(BASE, 'players'), join(BASE, 'solo.yaml')]);
    expect(parseMultiworld({ lobby: { name: 'A' }, players: ['/abs/p.yaml'] }, BASE).players).toEqual([resolve('/abs/p.yaml')]);
  });

  test('refuses an unknown key with its path', () => {
    expect(() => parseMultiworld({ ...valid, extra: 1 }, BASE)).toThrow(/^extra is not a known key/);
    expect(() => parseMultiworld({ ...valid, options: { hintCosts: 5 } }, BASE)).toThrow(/^options\.hintCosts is not a known key/);
    expect(() => parseMultiworld({ ...valid, games: [{ apworld: 'a', nope: 1 }] }, BASE)).toThrow(/^games\[0\]\.nope is not a known key/);
  });

  test.each([
    [{ ...valid, options: { hintCost: 500 } }, /^options\.hintCost is refused: hintCost must be a whole number from 0 to 100/],
    [{ ...valid, lobby: { name: 'A', admission: 'secret' } }, /^lobby\.admission is refused/],
    [{ ...valid, options: { releaseMode: 'sometimes' } }, /^options\.releaseMode is refused/],
    [{ ...valid, engine: 0.6 }, /^engine must be an Archipelago version in quotes/],
    [{ ...valid, games: [{ apworld: 'a', file: 'b.apworld' }] }, /^games\[0\] needs exactly one of apworld or file/],
    [{ ...valid, players: [] }, /^players must be a list/],
    [{ ...valid, lobby: { admission: 'open' } }, /^lobby\.name is required/],
    [{ players: ['p.yaml'] }, /^lobby is required/],
  ])('refuses a bad value: %#', (file, message) => {
    expect(() => parseMultiworld(file, BASE)).toThrow(message);
  });
});
