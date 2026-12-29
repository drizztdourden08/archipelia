/* @layer tests @kind test */
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import type { ArchipeliaWorld, LobbySetup, SetupOption } from '../src';
import { apworldOptions, checkWorld, fitSetup, withApworldOptions } from '../src';

const fixture = (name: string): unknown => JSON.parse(readFileSync(new URL(`../fixtures/worlds/relic-of-the-past.${name}.json`, import.meta.url), 'utf8'));

const rawWorld = (): Record<string, unknown> => fixture('world') as Record<string, unknown>;

const relic = (): ArchipeliaWorld => {
  const checked = checkWorld(rawWorld());
  if (!checked.ok) throw new Error(JSON.stringify(checked.problems));
  return checked.world;
};

const resolved = (): ArchipeliaWorld => withApworldOptions(relic(), apworldOptions(fixture('options')) ?? []);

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
    delete world.apworld;
    const [offer] = world.plays;
    const bad = { ...world, plays: [{ ...offer, options: [{ name: 'goal', label: 'Goal', kind: 'choice', choices: [{ value: 'ganon', label: 'Ganon' }], default: 'moon' }] }] };
    expect(checkWorld(bad)).toMatchObject({ ok: false, problems: [{ path: '/plays/0/options/0/default' }] });
  });

  test('a world that names its apworld and lists options is refused', () => {
    expect(checkWorld(resolved())).toMatchObject({ ok: false, problems: [{ path: '/plays/0/options' }] });
  });

  test('the options of the apworld carry their types and defaults, the dict included', () => {
    expect(apworldOptions(fixture('options'))?.map(({ name, kind, default: value }) => [name, kind, value])).toEqual([
      ['goal', 'choice', 'ganon'],
      ['mode', 'choice', 'open'],
      ['include_npc_checks', 'toggle', true],
      ['crystals_needed_for_gt', 'range', 7],
      ['pre_rolled', 'dict', {}],
    ]);
  });

  test('a declaration of the wrong format or with no plays fails the schema', () => {
    expect(checkWorld({ ...rawWorld(), format: 2 }).ok).toBe(false);
    expect(checkWorld({ ...rawWorld(), plays: [] }).ok).toBe(false);
  });
});

describe('a race setup checked against its world', { tags: ['critical'] }, () => {
  test('the sent options and the dict defaults are kept, the seed stays a race setting and the form defaults to the first one', () => {
    const sent = [{ name: 'goal', value: 'crystals' }];
    const fit = fitSetup(resolved(), archipelagoRace, setupOf(sent, { seed: '4242' }));
    expect(fit).toEqual({ ok: true, setup: setupOf([...sent, { name: 'pre_rolled', value: {} }], { seed: '4242', form: 'own-copy' }) });
  });

  test('an option the world does not declare, or a value it does not offer, is refused', () => {
    const unknown = fitSetup(resolved(), archipelagoRace, setupOf([{ name: 'speed', value: 'fast' }]));
    const offLimits = fitSetup(resolved(), archipelagoRace, setupOf([{ name: 'mode', value: 'sideways' }]));
    expect([unknown, offLimits].map((fit) => (fit.ok ? 'kept' : fit.failure.code))).toEqual(['setup-refused', 'setup-refused']);
  });

  test('a form on a self room and a play the world does not offer are refused', () => {
    const selfForm = fitSetup(relic(), { play: 'race', room: 'self' }, setupOf([], { form: 'shared' }));
    const together = fitSetup(relic(), { play: 'together', room: 'archipelago' }, setupOf([], { play: 'together' }));
    expect([selfForm.ok, together.ok]).toEqual([false, false]);
  });
});
