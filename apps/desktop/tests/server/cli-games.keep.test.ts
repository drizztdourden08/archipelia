/* @layer tests @kind test */
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { answers, calls } from './support/recording-admin';
import { runCliIn } from './support/run-cli-in';
import { scratchFolder } from './support/scratch-folder';

vi.mock('../../server/cli/target/with-admin', () => import('./support/recording-admin'));

const scratch = scratchFolder('archipelia-cli-games-');

beforeEach(() => {
  calls.length = 0;
  Object.keys(answers).forEach((key) => delete answers[key]);
});

const run = (words: string[]) => runCliIn(scratch.dir, words);

const callsOf = (type: string) => calls.filter((call) => call.type === type);

describe('K7 the games commands', { tags: ['critical'] }, () => {
  test('games list prints a table, and the raw rows with --json', async () => {
    answers['game.list'] = [{ apworld: 'zelda', game: 'A Link to the Past', version: '1.2.0', source: 'official' }];
    const table = await run(['games', 'list']);
    expect(table.code).toBe(0);
    expect(table.out.join('\n')).toContain('A Link to the Past');
    expect(table.out[0]).toContain('VERSION');
    const json = await run(['games', 'list', '--json']);
    expect(JSON.parse(json.out.join('\n'))).toEqual(answers['game.list']);
  });

  test('games install asks for a name, and installs an id of the catalog by its source', async () => {
    expect((await run(['games', 'install'])).code).toBe(2);
    answers['game.search'] = { entries: [{ apworld: 'pokemon', source: 'index', versions: ['1.0.0'] }] };
    answers['game.packages'] = { packages: [] };
    answers['game.install'] = { apworld: 'pokemon', game: 'Pokemon', version: '1.0.0', source: 'index' };
    const done = await run(['games', 'install', 'pokemon', '--version', '1.0.0']);
    expect(done.code).toBe(0);
    expect(done.out).toContain('Pokemon 1.0.0 is installed.');
    expect(callsOf('game.install')[0]?.params).toMatchObject({ kind: 'index', apworld: 'pokemon', version: '1.0.0' });
    expect(callsOf('game.upload.begin')).toHaveLength(0);
  });

  test('games install of an id that needs packages stops until --yes', async () => {
    answers['game.search'] = { entries: [{ apworld: 'pokemon', source: 'index', versions: [] }] };
    answers['game.packages'] = { packages: [{ name: 'numpy', version: '2.0.0', pin: 'numpy==2.0.0' }] };
    answers['game.install'] = { apworld: 'pokemon', game: 'Pokemon', version: '1.0.0', source: 'index' };
    const refused = await run(['games', 'install', 'pokemon']);
    expect(refused.code).toBe(1);
    expect(refused.err.join('\n')).toContain('numpy 2.0.0');
    expect(callsOf('game.install')).toHaveLength(0);
    const accepted = await run(['games', 'install', 'pokemon', '--yes']);
    expect(accepted.code).toBe(0);
    expect(callsOf('game.install')[0]?.params).toMatchObject({ acceptPackages: true });
  });
});

describe('I-220 the official games', { tags: ['critical'] }, () => {
  const entries = [
    { apworld: 'clique', game: 'Clique', displayName: 'Clique', source: 'official', versions: [] },
    { apworld: 'zelda', game: 'A Link to the Past', displayName: 'A Link to the Past', source: 'official', versions: [] },
    { apworld: 'zelda_hack', game: 'A Link to the Past', displayName: 'A Link to the Past', source: 'index', versions: ['1.0.0'] },
  ];

  test('games list --available adds the official games that are not installed', async () => {
    answers['game.list'] = [{ apworld: 'zelda', game: 'A Link to the Past', version: '0.6.8', source: 'official' }];
    answers['game.search'] = { entries };
    const plain = await run(['games', 'list']);
    expect(plain.out.join('\n')).not.toContain('Clique');
    const json = await run(['games', 'list', '--available', '--json']);
    expect(JSON.parse(json.out.join('\n'))).toEqual([
      { apworld: 'zelda', game: 'A Link to the Past', version: '0.6.8', source: 'official', installed: true },
      { apworld: 'clique', game: 'Clique', version: '', source: 'official', installed: false },
    ]);
  });

  test('games install takes an official game by name, and refuses an ambiguous name', async () => {
    answers['game.search'] = { entries };
    answers['game.install'] = { apworld: 'clique', game: 'Clique', version: '0.6.8', source: 'official' };
    expect((await run(['games', 'install', 'clique'])).code).toBe(0);
    expect((await run(['games', 'install', 'Clique'])).code).toBe(0);
    expect(callsOf('game.install')[1]?.params).toMatchObject({ kind: 'official', apworld: 'clique' });
    const ambiguous = await run(['games', 'install', 'A Link to the Past']);
    expect(ambiguous.code).toBe(1);
    expect(ambiguous.err.join('\n')).toContain('zelda (A Link to the Past, official), zelda_hack');
    expect(callsOf('game.install')).toHaveLength(2);
  });
});

describe('K7 the games commands with files', { tags: ['critical'] }, () => {
  test('games install of an .apworld file uploads it then installs it as a file', async () => {
    const file = join(scratch.dir, 'custom.apworld');
    await writeFile(file, 'zip-bytes');
    answers['game.upload.begin'] = { uploadId: 'up-1' };
    answers['game.install'] = { apworld: 'custom', game: 'Custom', version: '0.1.0', source: 'file' };
    const done = await run(['games', 'install', file]);
    expect(done.code).toBe(0);
    expect(callsOf('game.upload.begin')[0]?.params).toMatchObject({ fileName: 'custom.apworld', size: 9 });
    expect(callsOf('game.upload.chunk')).toHaveLength(1);
    expect(callsOf('game.install')[0]?.params).toMatchObject({ kind: 'file', uploadId: 'up-1' });
    const missing = await run(['games', 'install', join(scratch.dir, 'none.apworld')]);
    expect(missing.code).toBe(1);
    expect(missing.err[0]).toContain('There is no file');
  });

  test('games check prints each issue with file, document, name and message, and exits 1', async () => {
    const file = join(scratch.dir, 'player.yaml');
    await writeFile(file, 'name: Ann\ngame: Pokemon\n');
    answers['yaml.check'] = { ok: false, issues: [{ document: 2, name: 'Ann', message: 'Ann is for Pokemon, which is not installed' }], slots: [] };
    const bad = await run(['games', 'check', file]);
    expect(bad.code).toBe(1);
    const line = bad.out.find((text) => text.includes('Ann is for')) ?? '';
    expect(line).toContain(file);
    expect(line).toMatch(/\s2\s+Ann\s+Ann is for/);
    answers['yaml.check'] = { ok: true, issues: [], slots: [] };
    expect((await run(['games', 'check', file])).code).toBe(0);
    expect((await run(['games', 'check'])).code).toBe(2);
  });
});
