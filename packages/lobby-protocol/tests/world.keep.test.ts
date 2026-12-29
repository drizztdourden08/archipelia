/* @layer tests @kind test */
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import type { ArchipeliaWorld, LobbySetup, SetupOption } from '../src';
import { checkWorld, fitSetup } from '../src';

const rawWorld = (): Record<string, unknown> =>
  JSON.parse(readFileSync(new URL('../fixtures/worlds/relic-of-the-past.world.json', import.meta.url), 'utf8')) as Record<string, unknown>;

const relic = (): ArchipeliaWorld => {
  const checked = checkWorld(rawWorld());
  if (!checked.ok) throw new Error(JSON.stringify(checked.problems));
  return checked.world;
};

const setupOf = (options: SetupOption[], extra: Partial<LobbySetup> = {}): LobbySetup => ({
  game: { id: 'relic-of-the-past', version: '0.22.0' },
  play: 'race',
  options,
  facts: [{ name: 'rom', value: 'a'.repeat(64) }],
  ...extra,
});

const archipelagoRace = { play: 'race', room: 'archipelago' } as const;

describe('an Archipelia world declaration', { tags: ['critical'] }, () => {
  test('the Relic of the Past draft passes the world schema and its rules', () => {
    expect(checkWorld(rawWorld())).toMatchObject({ ok: true, world: { game: { id: 'relic-of-the-past' } } });
  });

  test('a declaration with a default it does not offer is refused', () => {
    const world = relic();
    const [offer] = world.plays;
    const bad = { ...world, plays: [{ ...offer, options: [{ name: 'goal', label: 'Goal', kind: 'choice', choices: [{ value: 'ganon', label: 'Ganon' }], default: 'moon' }] }] };
    expect(checkWorld(bad)).toMatchObject({ ok: false, problems: [{ path: '/plays/0/options/0/default' }] });
  });

  test('a declaration of the wrong format or with no plays fails the schema', () => {
    expect(checkWorld({ ...rawWorld(), format: 2 }).ok).toBe(false);
    expect(checkWorld({ ...rawWorld(), plays: [] }).ok).toBe(false);
  });
});

describe('a race setup checked against its world', { tags: ['critical'] }, () => {
  test('missing options are filled with their defaults and the form defaults to the first one', () => {
    const fit = fitSetup(relic(), archipelagoRace, setupOf([{ name: 'goal', value: 'crystals' }]));
    expect(fit).toEqual({
      ok: true,
      setup: setupOf(
        [
          { name: 'seed', value: '' },
          { name: 'goal', value: 'crystals' },
          { name: 'mode', value: 'open' },
          { name: 'glitches_required', value: 'no_glitches' },
        ],
        { form: 'own-copy' },
      ),
    });
  });

  test('an option the world does not declare, or a value it does not offer, is refused', () => {
    const unknown = fitSetup(relic(), archipelagoRace, setupOf([{ name: 'speed', value: 'fast' }]));
    const offLimits = fitSetup(relic(), archipelagoRace, setupOf([{ name: 'mode', value: 'sideways' }]));
    expect([unknown, offLimits].map((fit) => (fit.ok ? 'kept' : fit.failure.code))).toEqual(['setup-refused', 'setup-refused']);
  });

  test('a form on a self room and a play the world does not offer are refused', () => {
    const selfForm = fitSetup(relic(), { play: 'race', room: 'self' }, setupOf([], { form: 'shared' }));
    const together = fitSetup(relic(), { play: 'together', room: 'archipelago' }, setupOf([], { play: 'together' }));
    expect([selfForm.ok, together.ok]).toEqual([false, false]);
  });
});
