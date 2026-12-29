/* @layer tests @kind test */
import { EventEmitter } from 'node:events';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { EngineRuntime, ServerSettings } from '@archipelia/model';

const server = vi.hoisted(() => ({ line: (_text: string): void => undefined, write: vi.fn() }));

vi.mock('@archipelia/engine', () => ({
  spawnPython: (_runtime: unknown, { onLine }: { onLine: (text: string) => void }) => {
    server.line = onLine;
    return Object.assign(new EventEmitter(), { exitCode: null, signalCode: null, stdin: { writable: true, write: server.write } });
  },
}));
vi.mock('../src/local/server-args', () => ({ serverArgs: () => [] }));

const { createLocalHost } = await import('../src/local/local-host');

const opened = async (hostingLine: string, password?: string) => {
  const host = createLocalHost({ runtime: {} as EngineRuntime, port: 38281, advertiseHost: '192.168.1.20' });
  const sessionDir = await mkdtemp(join(tmpdir(), 'archipelia-host-'));
  server.line = () => undefined;
  const before = server.line;
  const ready = vi.fn();
  const room = host.resume({ sessionId: 'r1', sessionDir, seedFile: 'AP_1.zip', server: {} as ServerSettings, password }).then(ready);
  await vi.waitFor(() => expect(server.line).not.toBe(before));
  server.line(hostingLine);
  server.line('server listening on 0.0.0.0:38281');
  return { ready, room };
};

describe('K1 I-229 a room without a password never opens with the one its AP save kept', { tags: ['critical'] }, () => {
  beforeEach(() => server.write.mockClear());

  test('the saved password is cleared before the room counts as open', async () => {
    const { ready, room } = await opened('Hosting game at 1.2.3.4:38281 (Password: old)');
    await vi.waitFor(() => expect(server.write).toHaveBeenCalledWith('/option password null\n'));
    expect(ready).not.toHaveBeenCalled();
    server.line('Set option password to None');
    await room;
    expect(ready).toHaveBeenCalledWith({ host: '192.168.1.20', port: 38281 });
  });

  test('a password the owner set is kept', async () => {
    const { room } = await opened('Hosting game at 1.2.3.4:38281 (Password: mine)', 'mine');
    await room;
    expect(server.write).not.toHaveBeenCalled();
  });

  test('a room that opens without a password gets no command', async () => {
    const { room } = await opened('Hosting game at 1.2.3.4:38281 (No password)');
    await room;
    expect(server.write).not.toHaveBeenCalled();
  });
});
