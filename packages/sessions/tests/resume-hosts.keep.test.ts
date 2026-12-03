/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import { resumeBlock } from '@archipelia/model';
import type { Endpoint, HostTarget, Session } from '@archipelia/model';
import type { HostResume, SessionHost } from '@archipelia/hosts';
import { createSessionService } from '../src/service/session-service';
import { createRunStore } from '../src/store/create-run-store';
import { runFiles } from './run-files';
import { SNAPSHOT } from './run-snapshot';
import { runtimeOf } from './runtime-of';

const GG: HostTarget = { kind: 'archipelago-gg' };

const REMOTE: HostTarget = { kind: 'remote', serverId: 'box' };

const BOX: Endpoint = { host: 'box.example', port: 38281 };

const SLEPT: Endpoint = { host: 'archipelago.gg', port: 38281, roomUrl: 'https://archipelago.gg/room/cm9vbQ' };

const WOKE: Endpoint = { ...SLEPT, port: 51234 };

const GONE = 'The room folder /srv/ap/archipelia/sessions/r1 is gone from the server.';

const stoppedOn = (host: HostTarget, patch: Partial<Session> = {}): Session => ({
  id: 'r1', snapshot: { ...SNAPSHOT, host }, status: 'stopped', createdAt: 0, seed: '1', lobbyId: 'lb_1',
  players: [{ slot: 1, name: 'Drizzt', game: 'Celeste' }], output: { zip: 'AP_1.zip', files: [], generateLog: '' }, ...patch,
});

const hostOf = (kind: HostTarget['kind'], resume: SessionHost['resume']): SessionHost => ({
  kind, resume, start: () => Promise.reject(new Error('a resume never opens a new room')), command: () => Promise.resolve(), onLog: () => () => undefined, stop: () => Promise.resolve(),
});

const serviceWith = (run: Session, resume: SessionHost['resume']) => {
  const files = runFiles({ 'runs/r1.json': run });
  const runs = createRunStore(files);
  const hostFor = () => Promise.resolve(hostOf(run.snapshot.host.kind, resume));
  const deps = { files, runs, hostFor, runtime: () => Promise.resolve(runtimeOf('ap-0.6.8', '0.6.8')), resolveSecret: () => Promise.resolve(null), emit: () => undefined };
  return { service: createSessionService(deps as never), runs };
};

describe('K1 I-190 every host kind resumes its own room', { tags: ['critical'] }, () => {
  test('each host kind says what it needs to resume', () => {
    expect(resumeBlock(stoppedOn(REMOTE))).toBeUndefined();
    expect(resumeBlock(stoppedOn(REMOTE, { output: undefined }))).toMatch('no seed');
    expect(resumeBlock(stoppedOn(GG, { endpoint: SLEPT }))).toBeUndefined();
    expect(resumeBlock(stoppedOn(GG))).toMatch('no archipelago.gg room');
    expect(resumeBlock(stoppedOn(GG, { endpoint: SLEPT, status: 'hosting' }))).toMatch('already running');
  });

  test('a remote room resumes through its host on the stored zip and keeps its seats', async () => {
    const resume = vi.fn((_input: HostResume) => Promise.resolve(BOX));
    const { service } = serviceWith(stoppedOn(REMOTE, { endpoint: BOX }), resume);
    const resumed = await service.resume('r1');
    expect(resume.mock.calls[0]?.[0]).toMatchObject({ sessionId: 'r1', previous: BOX });
    expect(resume.mock.calls[0]?.[0].seedFile).toMatch(/r1[\\/]output[\\/]AP_1\.zip$/);
    expect(resumed).toMatchObject({ status: 'hosting', seed: '1', endpoint: BOX, players: [{ slot: 1, name: 'Drizzt' }] });
  });

  test('a remote resume that finds no folder fails with the host sentence and no port hint', async () => {
    const resume = vi.fn<SessionHost['resume']>().mockRejectedValue(new Error(GONE));
    const { service, runs } = serviceWith(stoppedOn(REMOTE, { endpoint: BOX }), resume);
    await expect(service.resume('r1')).rejects.toThrow(`Could not resume the room: ${GONE}`);
    expect(await runs.get('r1')).toMatchObject({ status: 'stopped', error: `Could not resume the room: ${GONE}` });
    expect(service.running('r1')).toBe(false);
  });

  test('a gg room wakes from its stored room and the run keeps the new port for the lobby', async () => {
    const resume = vi.fn((_input: HostResume) => Promise.resolve(WOKE));
    const { service, runs } = serviceWith(stoppedOn(GG, { endpoint: SLEPT }), resume);
    await service.resume('r1');
    expect(resume.mock.calls[0]?.[0].previous).toEqual(SLEPT);
    expect(await runs.get('r1')).toMatchObject({ status: 'hosting', lobbyId: 'lb_1', endpoint: WOKE });
  });
});
