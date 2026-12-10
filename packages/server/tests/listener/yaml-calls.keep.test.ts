/* @layer tests @kind test */
import { afterEach, describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import { startLobbyRig } from '../../src/testing';
import { toolsOf, ZELDA } from './admin-calls-kit';

const stops: (() => Promise<void>)[] = [];

afterEach(async () => {
  await Promise.all(stops.splice(0).map((stop) => stop()));
});

const start = async () => {
  const rig = await startLobbyRig(toolsOf({ installed: () => Promise.resolve([ZELDA]) }));
  stops.push(rig.stop);
  return rig;
};

const DOCUMENTS = [
  'name: Ana', 'game: Zelda', 'Zelda:', '  goal: pedestal', '  count:', '    3: 50', '    7: 50', '---',
  'name: Bob', 'game: Zelda', 'Zelda:', '  count: 99', '  speed: fast', '---',
  'name: Cy', 'game:', '  Zelda: 50', '  Metroid: 50', '---',
  'name: Di', 'game: Metroid', '',
].join('\n');

describe('I-210 yaml.template writes a starter file for an installed game', { tags: ['critical'] }, () => {
  test('gives every option its default under the game name', async () => {
    const rig = await start();
    const { yaml } = (await rig.call('yaml.template', { game: 'Zelda', name: 'Ana' })) as { yaml: string };
    expect(parse(yaml)).toEqual({ name: 'Ana', game: 'Zelda', Zelda: { goal: 'ganon', death_link: false, count: 5 } });
    await expect(rig.call('yaml.template', { game: 'Metroid' })).rejects.toThrow('not installed');
  });
});

describe('I-210 yaml.check reads every document of a player file', { tags: ['critical'] }, () => {
  test('hands back the clean documents as slots and names each issue', async () => {
    const rig = await start();
    const report = (await rig.call('yaml.check', { yaml: DOCUMENTS })) as { ok: boolean; issues: { document: number; message: string }[]; slots: { name: string; yaml: string }[] };
    expect(report.ok).toBe(false);
    expect(report.slots.map((slot) => slot.name)).toEqual(['Ana']);
    expect(parse(report.slots[0]?.yaml ?? '')).toMatchObject({ name: 'Ana', Zelda: { goal: 'pedestal' } });
    const messages = report.issues.map((issue) => `${issue.document}: ${issue.message}`);
    expect(messages.some((line) => line.startsWith('2: ') && line.includes('count'))).toBe(true);
    expect(messages.some((line) => line.startsWith('2: ') && line.includes('speed'))).toBe(true);
    expect(messages.some((line) => line.includes('weighted list'))).toBe(true);
    expect(messages.some((line) => line.includes('Metroid, which is not installed'))).toBe(true);
    expect(report.issues.some((issue) => issue.document === 1)).toBe(false);
  });

  test('is ok for a clean file and refuses an empty one', async () => {
    const rig = await start();
    expect(await rig.call('yaml.check', { yaml: 'name: Ana\ngame: Zelda\nZelda:\n  death_link: true\n' })).toMatchObject({ ok: true, issues: [] });
    expect(await rig.call('yaml.check', { yaml: '# nothing here' })).toMatchObject({ ok: false, slots: [] });
  });
});
