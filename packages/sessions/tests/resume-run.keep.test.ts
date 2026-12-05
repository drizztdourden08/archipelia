/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import { resumeBlock } from '@archipelia/model';
import type { Endpoint, Session } from '@archipelia/model';
import type { HostStart, SessionHost } from '@archipelia/hosts';
import { createSessionService } from '../src/service/session-service';
import { createRunStore } from '../src/store/create-run-store';
import { runFiles } from './run-files';
import { SNAPSHOT } from './run-snapshot';
import { runtimeOf } from './runtime-of';

const SEED = '38921167987315781731';

const ZIP = `AP_${SEED}.zip`;

const ROOM: Endpoint = { host: 'localhost', port: 38281 };

const SAVED_LINE = { at: 1, text: '(Team #1) Drizzt sent Strawberry to Drizzt (Chapter 1)' };

const stoppedRun = (patch: Partial<Session> = {}): Session => ({
  id: 'r1', snapshot: SNAPSHOT, status: 'stopped', createdAt: 0, seed: SEED, lobbyId: 'lb_1',
  players: [{ slot: 1, name: 'Drizzt', game: 'Celeste' }], output: { zip: ZIP, files: [], generateLog: '' }, endpoint: ROOM, ...patch,
});

const fakeHost = (start: SessionHost['start']): SessionHost => ({
  kind: 'local', start, resume: start, command: () => Promise.resolve(), onLog: () => () => undefined, onExit: () => undefined, stop: () => Promise.resolve(),
});

const serviceWith = (stored: Record<string, unknown>, start: SessionHost['start']) => {
  const files = runFiles(stored);
  const runs = createRunStore(files);
  const hostFor = vi.fn((_binding: unknown) => Promise.resolve(fakeHost(start)));
  const deps = { files, runs, hostFor, runtime: () => Promise.resolve(runtimeOf('ap-0.6.8', '0.6.8')), resolveSecret: () => Promise.resolve(null), emit: () => undefined };
  return { service: createSessionService(deps as never), runs, hostFor };
};

describe('K1 I-189 a stopped room resumes on its own seed', { tags: ['critical'] }, () => {
  test('only a stopped or failed run with a seed can resume', () => {
    expect(resumeBlock(stoppedRun())).toBeUndefined();
    expect(resumeBlock(stoppedRun({ status: 'failed' }))).toBeUndefined();
    expect(resumeBlock(stoppedRun({ status: 'hosting' }))).toMatch('already running');
    expect(resumeBlock(stoppedRun({ output: undefined }))).toMatch('no seed');
    expect(resumeBlock(stoppedRun({ status: 'generating' }))).toMatch('no seed');
    expect(resumeBlock(stoppedRun({ snapshot: { ...SNAPSHOT, host: { kind: 'remote', serverId: 's' } } }))).toBeUndefined();
  });

  test('resume hosts the same seed file on the same port, keeps the lobby and the saved log', async () => {
    const start = vi.fn((_input: HostStart) => Promise.resolve(ROOM));
    const { service, runs, hostFor } = serviceWith({ 'runs/r1.json': stoppedRun(), 'r1/server-log.json': [SAVED_LINE] }, start);
    const resumed = await service.resume('r1');
    expect(hostFor.mock.calls[0]?.[0]).toEqual({ kind: 'local', port: 38281 });
    expect(start.mock.calls[0]?.[0].seedFile).toMatch(new RegExp(`r1[\\\\/]output[\\\\/]${ZIP}$`));
    expect(resumed).toMatchObject({ id: 'r1', status: 'hosting', seed: SEED, lobbyId: 'lb_1', endpoint: ROOM });
    expect(await runs.get('r1')).toMatchObject({ status: 'hosting' });
    expect(await service.logOf('r1')).toContainEqual(SAVED_LINE);
    await expect(service.resume('r1')).rejects.toThrow('already starting or running');
  });

  test('a failed resume throws a sentence with the port, keeps the run stopped with the error, and can be tried again', async () => {
    const start = vi.fn<SessionHost['start']>()
      .mockRejectedValueOnce(new Error('MultiServer exited with code 1 before hosting'))
      .mockResolvedValueOnce(ROOM);
    const { service, runs } = serviceWith({ 'runs/r1.json': stoppedRun() }, start);
    await expect(service.resume('r1')).rejects.toThrow(/port 38281: MultiServer exited with code 1/);
    expect(await runs.get('r1')).toMatchObject({ status: 'stopped', error: expect.stringContaining('MultiServer exited') as unknown });
    expect(service.running('r1')).toBe(false);
    await expect(service.resume('r1')).resolves.toMatchObject({ status: 'hosting', error: undefined });
  });

  test('refuses a run it does not hold and a run with no seed, without starting a server', async () => {
    const start = vi.fn((_input: HostStart) => Promise.resolve(ROOM));
    const { service, hostFor } = serviceWith({ 'runs/r2.json': stoppedRun({ id: 'r2', output: undefined }) }, start);
    await expect(service.resume('missing')).rejects.toThrow('not in the list');
    await expect(service.resume('r2')).rejects.toThrow('no seed');
    expect(hostFor).not.toHaveBeenCalled();
  });
});
