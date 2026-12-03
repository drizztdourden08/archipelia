/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import type { Session } from '@archipelia/model';
import { loggedCall } from '../../electron/sessions/logged-call';
import { FAILED_CALL } from '../../electron/sessions/sessions.constants';
import type { LiveTab } from '../../src/live/live.type';
import { againPlan } from '../../src/runs/again-plan';
import { HELD_ROOM } from '../../src/runs/runs.constants';
import { newTemplate } from '../../src/views/SessionBuilder/behavior/new-template';

const runOf = (patch: Partial<Session> = {}): Session => ({
  id: 'r1', snapshot: { ...newTemplate('t1'), host: { kind: 'local', port: 38281 } }, status: 'stopped', createdAt: 0,
  seed: '38921167987315781731', output: { zip: 'AP_38921167987315781731.zip', files: [], generateLog: '' }, ...patch,
});

const TAB: LiveTab = {
  tabId: 'tab1', sessionId: 't1', serverId: 'local', lobbyId: 'lb_1', runId: 'r1', overrides: {}, changes: [], lan: false, direct: false, openedAt: 0,
};

describe('K1 I-189 Run again on a stopped room is never silent', { tags: ['critical'] }, () => {
  test('the stopped room a tab holds resumes in that tab, on this computer or a remote server', () => {
    expect(againPlan(runOf(), [TAB])).toEqual({ kind: 'resume', tabId: 'tab1' });
    const remote = runOf({ snapshot: { ...newTemplate('t1'), host: { kind: 'remote', serverId: 's' } } });
    expect(againPlan(remote, [TAB])).toEqual({ kind: 'resume', tabId: 'tab1' });
  });

  test('a held room that cannot resume is refused with a reason, not shown again unchanged', () => {
    const roomless = runOf({ snapshot: { ...newTemplate('t1'), host: { kind: 'archipelago-gg' } } });
    expect(againPlan(roomless, [TAB])).toEqual({ kind: 'blocked', reason: HELD_ROOM });
  });

  test('a run no tab holds, or a failed run, makes a new seed', () => {
    expect(againPlan(runOf(), [{ ...TAB, runId: 'other' }])).toEqual({ kind: 'new' });
    expect(againPlan(runOf({ status: 'failed' }), [TAB])).toEqual({ kind: 'new' });
  });

  test('a failed start or resume writes a main log line and still rejects with its error', async () => {
    const log = vi.fn();
    const boom = new Error('Could not resume the room on port 38281');
    await expect(loggedCall(log, FAILED_CALL.resume('r1'), () => Promise.reject(boom))).rejects.toBe(boom);
    expect(log).toHaveBeenCalledWith('the room of run r1 did not resume: Could not resume the room on port 38281', 'error');
    await expect(loggedCall(log, FAILED_CALL.start('t1'), () => { throw new Error('no lobby'); })).rejects.toThrow('no lobby');
    expect(log).toHaveBeenLastCalledWith('the session t1 did not start: no lobby', 'error');
  });

  test('a call that works writes no log line', async () => {
    const log = vi.fn();
    await expect(loggedCall(log, FAILED_CALL.start('t1'), () => Promise.resolve('ok'))).resolves.toBe('ok');
    expect(log).not.toHaveBeenCalled();
  });
});
