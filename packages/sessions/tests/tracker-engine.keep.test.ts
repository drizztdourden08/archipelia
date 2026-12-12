/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { Session } from '@archipelia/model';
import type { ServiceDeps } from '../src/service/service-deps.type';
import { regenerateOf } from '../src/tracker-run/regenerate-of';
import { trackerEngineOf } from '../src/tracker-run/tracker-engine-of';
import { runEndOf } from '../src/run-end';
import { runFiles } from './run-files';
import { SNAPSHOT } from './run-snapshot';
import { runtimeOf } from './runtime-of';

const PLAIN = runtimeOf('ap-0.6.8', '0.6.8');

const OWN = { ...PLAIN, root: '/lobbies/lb_1/overlay' };

const TOOL = { 'ootrr_options.ootrr_exe': '/tools/ootrr.exe' };

const SESSION: Session & { output: NonNullable<Session['output']> } = {
  id: 'r1', snapshot: SNAPSHOT, status: 'hosting', createdAt: 0, lobbyId: 'lb_1', output: { zip: 'AP_1.zip', files: [], generateLog: 'generate.log' },
};

const depsWith = (lobbyEngine: ServiceDeps['lobbyEngine']) => ({
  runtime: () => Promise.resolve(PLAIN),
  lobbyEngine,
  files: { ...runFiles({ 'r1/players': true }), readText: () => Promise.resolve('Generating for 2 players, 8 Seed 146 with plando: bosses') },
}) as never;

describe('K1 I-244 a lobby room is regenerated in its own engine', { tags: ['critical'] }, () => {
  test('with the lobby engine, the seed is regenerated there', async () => {
    const deps = depsWith(() => Promise.resolve({ runtime: OWN, hostOptions: TOOL }));
    const engine = await trackerEngineOf(deps, SESSION);
    expect(engine).toEqual({ runtime: OWN, complete: true, hostOptions: TOOL });
    expect(await regenerateOf(deps, SESSION, engine)).toMatchObject({ playersDir: 'r1/players', seed: '146', options: TOOL });
  });

  test('without it, the room is tracked but never regenerated in the wrong engine', async () => {
    const deps = depsWith(() => Promise.resolve(undefined));
    const engine = await trackerEngineOf(deps, SESSION);
    expect(engine).toEqual({ runtime: PLAIN, complete: false });
    expect(await regenerateOf(deps, SESSION, engine)).toBeUndefined();
  });
});

test('K1 I-253 a run ends with the checks of its save when the log missed some', { tags: ['critical'] }, () => {
  const end = runEndOf({
    players: [{ slot: 1, name: 'Marie', game: 'Celeste' }, { slot: 2, name: 'Johnny', game: 'Celeste' }], endedAt: 9, reason: 'stopped',
    tally: { startedAt: 1, lastAt: 8, checks: { Marie: 2, Johnny: 3 }, goals: {}, seen: {}, online: {} },
    saved: [{ team: 0, slot: 1, ids: [1, 2, 3, 4] }],
  });
  expect(end?.slots.map(({ checked }) => checked)).toEqual([4, 3]);
});
