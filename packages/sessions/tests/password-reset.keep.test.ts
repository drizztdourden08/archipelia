/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import type { Endpoint, Session } from '@archipelia/model';
import type { SessionHost } from '@archipelia/hosts';
import { passwordResetCommand } from '../src/service/password-reset-command';
import { createSessionService } from '../src/service/session-service';
import { createRunStore } from '../src/store/create-run-store';
import { runFiles } from './run-files';
import { SNAPSHOT } from './run-snapshot';
import { runtimeOf } from './runtime-of';

const ROOM: Endpoint = { host: 'localhost', port: 38281 };

const stoppedRun = (snapshot = SNAPSHOT): Session => ({
  id: 'r1', snapshot, status: 'stopped', createdAt: 0, seed: '1', lobbyId: 'lb_1',
  players: [{ slot: 1, name: 'Drizzt', game: 'Celeste' }], output: { zip: 'AP_1.zip', files: [], generateLog: '' }, endpoint: ROOM,
});

const resumeWith = async (snapshot: Session['snapshot']) => {
  const command = vi.fn(() => Promise.resolve());
  const host: SessionHost = {
    kind: 'local', start: () => Promise.resolve(ROOM), resume: () => Promise.resolve(ROOM), command, onLog: () => () => undefined, onExit: () => undefined, stop: () => Promise.resolve(),
  };
  const files = runFiles({ 'runs/r1.json': stoppedRun(snapshot) });
  const deps = { files, runs: createRunStore(files), hostFor: () => Promise.resolve(host), runtime: () => Promise.resolve(runtimeOf('ap-0.6.8', '0.6.8')), resolveSecret: () => Promise.resolve('pw'), emit: () => undefined };
  await createSessionService(deps as never).resume('r1');
  return command;
};

describe('K1 I-229 a room without a password clears the one saved in the AP save', { tags: ['critical'] }, () => {
  test('the command is only for a local room with no passwordRef', () => {
    expect(passwordResetCommand(SNAPSHOT)).toBe('/option password null');
    expect(passwordResetCommand({ ...SNAPSHOT, server: { ...SNAPSHOT.server, passwordRef: 'p1' } })).toBeNull();
    expect(passwordResetCommand({ ...SNAPSHOT, host: { kind: 'remote', serverId: 's' } })).toBeNull();
  });

  test('resume sends it when there is no password', async () => {
    expect(await resumeWith(SNAPSHOT)).toHaveBeenCalledWith('/option password null');
  });

  test('resume sends nothing when the owner set a password', async () => {
    expect(await resumeWith({ ...SNAPSHOT, server: { ...SNAPSHOT.server, passwordRef: 'p1' } })).not.toHaveBeenCalled();
  });
});
