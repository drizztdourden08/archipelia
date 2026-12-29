/* @layer tests @kind test */
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, test, vi } from 'vitest';
import type { ServerHost } from '@drizztdourden08/brock-electron/server';
import type { CoreDomains } from '../../src';
import { startCore } from '../../src';
import type * as LobbyServiceModule from '../../src/lobby/create-lobby-service';
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import { claimRoomPort } from '../../src/lobby/race-rooms/claim-room-port';
import { freePort } from '../../src/network/free-port';
import type * as FreePortModule from '../../src/network/free-port';
import { createNodeDomains, createNodeRest } from '../../src/node';

vi.mock('../../src/lobby/create-lobby-service', async (original) => {
  const real = await original<typeof LobbyServiceModule>();
  return { createLobbyService: vi.fn(real.createLobbyService) };
});

vi.mock('../../src/network/free-port', async (original) => {
  const real = await original<typeof FreePortModule>();
  return { freePort: vi.fn(real.freePort) };
});

describe('I-263 an automation run stays on the loopback', { tags: ['critical'] }, () => {
  test('the lobby listener and the room port probe use 127.0.0.1', async () => {
    const dataDir = await mkdtemp(join(tmpdir(), 'archipelia-loopback-'));
    const host: ServerHost<CoreDomains> = { dataDir, args: [], log: () => undefined, domains: createNodeDomains(dataDir) };
    const server = startCore(host, createNodeRest(host, { automation: true }));
    const endpoint = await server.listen({ port: 0, mode: 'lan' });
    expect(endpoint.host).toBe('127.0.0.1');
    const deps = vi.mocked(createLobbyService).mock.calls[0]?.[0];
    await claimRoomPort({ roomPorts: new Set(), book: { list: () => Promise.resolve([]) }, deps: { ...deps } }, 40000);
    expect(freePort).toHaveBeenCalledWith('127.0.0.1', expect.any(Number));
    await server.stop();
    await rm(dataDir, { recursive: true, force: true });
  });
});
