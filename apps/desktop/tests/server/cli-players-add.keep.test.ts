/* @layer tests @kind test */
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { addPlayers } from '../../server/cli/commands/players/add-players';
import { fakeAdminClient } from './support/fake-admin-client';

type Call = { type: string; params: Record<string, unknown> | undefined };

let dir = '';

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'archipelia-players-'));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

const fake = (calls: Call[]): AdminClient => fakeAdminClient((type, params) => {
  calls.push({ type, params });
  if (type === 'lobby.list') return Promise.resolve([{ id: 'l1', name: 'Friday' }]);
  if (type === 'yaml.check') {
    const text = String(params?.yaml);
    const name = /name: (\w+)/.exec(text)?.[1] ?? '';
    return Promise.resolve(text.includes('bad')
      ? { ok: false, issues: [{ document: 1, name, message: 'Weighted game lists are not supported.' }], slots: [] }
      : { ok: true, issues: [], slots: [{ name, game: 'Test', yaml: text }] });
  }
  return Promise.resolve({ id: 'l1', name: 'Friday' });
});

const run = async (calls: Call[], path: string, displayName?: string) => {
  const out: string[] = [];
  const err: string[] = [];
  const code = await addPlayers(fake(calls), { json: false, out: (line) => out.push(line), err: (line) => err.push(line) }, { lobby: 'friday', path, ...(displayName ? { displayName } : {}) });
  return { code, out, err };
};

describe('addPlayers', { tags: ['critical'] }, () => {
  test('adds every yaml and yml of a folder as checked slots under the display name', async () => {
    await mkdir(join(dir, 'players'));
    await writeFile(join(dir, 'players', 'a.yaml'), 'name: Alice\n');
    await writeFile(join(dir, 'players', 'b.yml'), 'name: Bob\n');
    await writeFile(join(dir, 'players', 'notes.txt'), 'name: Skipped\n');
    const calls: Call[] = [];
    const { code, out } = await run(calls, join(dir, 'players'), 'Host Hal');
    const add = calls.find((call) => call.type === 'host.slot.add');
    expect(code).toBe(0);
    expect(add?.params).toMatchObject({ lobbyId: 'l1', displayName: 'Host Hal' });
    expect((add?.params?.slots as { name: string }[]).map((slot) => slot.name)).toEqual(['Alice', 'Bob']);
    expect(out[0]).toContain('Alice');
  });

  test('refuses with the issues and adds nothing when a file fails the check', async () => {
    await writeFile(join(dir, 'ok.yaml'), 'name: Alice\n');
    await writeFile(join(dir, 'bad.yaml'), 'name: Bob\nbad: true\n');
    const calls: Call[] = [];
    const { code, err } = await run(calls, dir);
    expect(code).toBe(1);
    expect(err.join('\n')).toContain('bad.yaml, player file 1 (Bob): Weighted game lists are not supported.');
    expect(calls.some((call) => call.type === 'host.slot.add')).toBe(false);
  });

  test('says so when the folder holds no yaml', async () => {
    await expect(run([], dir)).rejects.toThrow(/holds no \.yaml or \.yml file/);
  });
});
