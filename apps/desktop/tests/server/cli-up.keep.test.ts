/* @layer tests @kind test */
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { parseCommand } from '../../server/cli/parse-command';
import { runCli } from '../../server/cli/run-cli';

type Call = { type: string; params: Record<string, unknown> | undefined };

const calls: Call[] = [];

const answers: Record<string, unknown> = {
  'engine.list': { installed: [{ id: 'e1', ap: '0.6.8', python: '3.12', state: 'ready' }], active: { id: 'e1' }, feed: { state: 'ok', releases: [] } },
  'game.list': [{ apworld: 'zelda', game: 'Zelda', version: '1.0.0', source: 'official' }],
  'lobby.list': [],
  'yaml.check': { ok: true, issues: [], slots: [{ name: 'Ana', game: 'Zelda', yaml: 'x' }] },
};

vi.mock('../../server/cli/target/with-admin', () => ({
  withAdmin: async (_context: unknown, work: (client: unknown) => Promise<unknown>) =>
    work({
      call: (type: string, params?: Record<string, unknown>) => {
        calls.push({ type, params });
        return Promise.resolve(answers[type]);
      },
      on: () => () => undefined,
      close: () => undefined,
    }),
}));

let dir = '';

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'archipelia-cli-up-'));
  calls.length = 0;
  answers['lobby.list'] = [];
  await writeFile(join(dir, 'ana.yaml'), 'name: Ana\ngame: Zelda\n');
  await writeFile(join(dir, 'mw.yaml'), 'lobby:\n  name: Friday\nengine: "0.6.8"\ngames:\n  - apworld: zelda\nplayers:\n  - ana.yaml\n');
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const run = async (words: string[]) => {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCli(parseCommand(words), { dataDir: dir, args: words, env: {}, out: (line) => out.push(line), err: (line) => err.push(line) });
  return { code, out, err };
};

const CHANGING = ['lobby.create', 'lobby.update', 'host.slot.add', 'host.slot.remove', 'engine.install', 'engine.switch', 'game.install', 'lobby.start'];

describe('K4 up', { tags: ['critical'] }, () => {
  test('--dry-run prints the plan, checks the players and changes nothing', async () => {
    const { code, out } = await run(['up', join(dir, 'mw.yaml'), '--dry-run', '--start']);
    expect(code).toBe(0);
    const text = out.join('\n');
    expect(text).toContain('engine: would use the active engine Archipelago 0.6.8.');
    expect(text).toContain('games: zelda is already installed.');
    expect(text).toContain('lobby: would make lobby "Friday".');
    expect(text).toContain('room: would start the room');
    expect(calls.some((call) => call.type === 'yaml.check')).toBe(true);
    expect(calls.filter((call) => CHANGING.includes(call.type))).toEqual([]);
  });

  test('--dry-run refuses a lobby that exists unless --yes is given', async () => {
    answers['lobby.list'] = [{ id: 'l1', name: 'friday', members: [] }];
    const refused = await run(['up', join(dir, 'mw.yaml'), '--dry-run']);
    expect(refused.code).toBe(1);
    expect(refused.err.join('\n')).toContain('already exists');
    expect((await run(['up', join(dir, 'mw.yaml'), '--dry-run', '--yes'])).code).toBe(0);
  });

  test('--json prints one object per step', async () => {
    const { out } = await run(['up', join(dir, 'mw.yaml'), '--dry-run', '--json']);
    const steps = out.map((line) => JSON.parse(line) as { step: string });
    expect(steps.map((entry) => entry.step)).toEqual(['file', 'engine', 'games', 'lobby', 'players', 'dry-run']);
  });

  test('a bad file is refused with the key path before the server is asked', async () => {
    await writeFile(join(dir, 'bad.yaml'), 'lobby:\n  name: A\n  seats: 99\nplayers:\n  - ana.yaml\n');
    const { code, err } = await run(['up', join(dir, 'bad.yaml'), '--dry-run']);
    expect(code).toBe(1);
    expect(err[0]).toMatch(/^lobby\.seats is refused/);
    expect(calls).toEqual([]);
  });
});
