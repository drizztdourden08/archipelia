/* @layer tests @kind test */
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { COMMANDS } from '../../server/cli/commands/commands.constants';
import { createKnownHosts } from '../../server/cli/commands/join/create-known-hosts';
import { parseJoinArgs } from '../../server/cli/commands/join/parse-join-args';
import { readYamls } from '../../server/cli/commands/join/read-yamls';
import { saveFiles } from '../../server/cli/commands/join/save-files';
import { parseCommand } from '../../server/cli/parse-command';

let dir = '';

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'cli-join-'));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

const argsOf = (argv: string[]) => {
  const parsed = parseCommand(argv);
  return parseJoinArgs({ words: parsed.words, flags: parsed.flags, args: argv });
};

describe('J1 the join command takes its arguments', { tags: ['critical'] }, () => {
  test('it is registered with its flags', () => {
    const join = COMMANDS.find((spec) => spec.name === 'join');
    expect(join?.flags.map((flag) => flag.name)).toEqual(['apworld', 'name', 'out', 'trust']);
  });

  test('an invite link holds the address and the code', () => {
    expect(argsOf(['join', 'wss://play.example.com:38290/k7qm-4xt2', 'me.yaml'])).toMatchObject({
      address: 'wss://play.example.com:38290', code: 'K7QM4XT2', yamlPath: 'me.yaml', out: '.', overwrite: false, apworlds: [],
    });
  });

  test('an address and a code, with every flag and two apworlds', () => {
    const argv = ['join', '192.168.1.20:38290', 'K7QM-4XT2', 'yamls', '--apworld', 'a.apworld', '--apworld=b.apworld', '--name', 'Cy', '--out', 'got', '--trust', 'ab:cd', '--yes'];
    expect(argsOf(argv)).toMatchObject({
      address: '192.168.1.20:38290', code: 'K7QM4XT2', yamlPath: 'yamls', apworlds: ['a.apworld', 'b.apworld'], name: 'Cy', out: 'got', trust: 'ab:cd', overwrite: true,
    });
  });

  test('a missing code, a missing file and extra words are refused with words', () => {
    expect(argsOf(['join', '192.168.1.20:38290', 'me.yaml'])).toContain('invite link');
    expect(argsOf(['join', 'wss://play.example.com/K7QM-4XT2'])).toContain('YAML');
    expect(argsOf(['join', 'wss://play.example.com/K7QM-4XT2', 'a.yaml', 'b.yaml'])).toContain('Too many');
  });
});

describe('J2 the YAML files are checked before anything is sent', { tags: ['critical'] }, () => {
  const write = (name: string, text: string) => writeFile(join(dir, name), text);

  test('a folder gives one entry per file, sorted', async () => {
    await write('b.yaml', 'name: Bea\ngame: Quest\n');
    await write('a.yml', 'name: Ann\ngame:\n  Quest: 1\n');
    await write('notes.txt', 'skip');
    const entries = await readYamls(dir);
    expect(entries.map((entry) => `${entry.name}/${entry.game}`)).toEqual(['Ann/Quest', 'Bea/Quest']);
  });

  test('two players in one file, a bad name and no game are refused', async () => {
    await write('two.yaml', 'name: A\ngame: Q\n---\nname: B\ngame: Q\n');
    await write('brace.yaml', 'name: "A{1}"\ngame: Q\n');
    await write('nogame.yaml', 'name: A\n');
    await expect(readYamls(join(dir, 'two.yaml'))).rejects.toThrow('more than one player');
    await expect(readYamls(join(dir, 'brace.yaml'))).rejects.toThrow('bad player name');
    await expect(readYamls(join(dir, 'nogame.yaml'))).rejects.toThrow('names no game');
  });

  test('two files for the same player are refused', async () => {
    await write('a.yaml', 'name: A\ngame: Q\n');
    await write('b.yaml', 'name: A\ngame: Q\n');
    await expect(readYamls(dir)).rejects.toThrow('Two files name the player A');
  });
});

describe('J3 the patch files land in the output folder', { tags: ['critical'] }, () => {
  const file = { slot: 'Cy', name: 'Cy.aptest', size: 3, bytes: new Uint8Array([1, 2, 3]) };

  test('it saves, then refuses to overwrite without yes', async () => {
    const out = join(dir, 'out');
    const [saved] = await saveFiles([file], out, false);
    expect(saved?.path).toBe(join(out, 'Cy.aptest'));
    expect([...(await readFile(join(out, 'Cy.aptest')))]).toEqual([1, 2, 3]);
    await expect(saveFiles([file], out, false)).rejects.toThrow('Add --yes');
    await expect(saveFiles([file], out, true)).resolves.toHaveLength(1);
  });

  test('a name from the host cannot leave the folder', async () => {
    const out = join(dir, 'out');
    await saveFiles([{ ...file, name: '../escape.aptest' }], out, false);
    expect((await stat(join(out, 'escape.aptest'))).isFile()).toBe(true);
    await expect(saveFiles([{ ...file, name: '..' }], out, false)).rejects.toThrow('safe file name');
  });
});

describe('J4 a trusted host is remembered', { tags: ['critical'] }, () => {
  test('it saves the pin under the config folder and finds it again', async () => {
    const hosts = createKnownHosts({ env: { XDG_CONFIG_HOME: dir } });
    const target = { secure: true, host: 'play.example.com', port: 38290 };
    expect(await hosts.find(target)).toBeUndefined();
    await hosts.trust('play.example.com', 38290, 'ab'.repeat(32));
    expect(await hosts.find(target)).toBe('ab'.repeat(32));
    expect(JSON.parse(await readFile(join(dir, 'archipelia', 'known-hosts.json'), 'utf8'))).toEqual({ 'play.example.com:38290': 'ab'.repeat(32) });
  });
});
