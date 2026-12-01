/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import type { DataFiles } from '@archipelia/model';
import { createLobbyTrust } from '../../src/lobby/trust/create-lobby-trust';
import { isOffline, offlineFetch } from '../../src/offline';

const empty = (): DataFiles => ({
  path: (rel = '') => `/data/${rel}`,
  exists: () => Promise.resolve(false),
  readJson: <T,>(_rel: string, fallback: T) => Promise.resolve(fallback),
  writeJson: () => Promise.resolve(),
  readText: () => Promise.resolve(null),
  writeText: () => Promise.resolve(),
  readBytes: () => Promise.resolve(null),
  writeBytes: () => Promise.resolve(),
  list: () => Promise.resolve([]),
  remove: () => Promise.resolve(),
});

describe('K6 I-181: ARCHIPELIA_OFFLINE keeps the lobby trust off the network', { tags: ['critical'] }, () => {
  test('only the value 1 turns the switch on', () => {
    expect(isOffline({ ARCHIPELIA_OFFLINE: '1' })).toBe(true);
    expect(isOffline({ ARCHIPELIA_OFFLINE: '0' })).toBe(false);
    expect(isOffline({})).toBe(false);
  });

  test('the offline fetch refuses without a request', async () => {
    const spy = vi.spyOn(globalThis, 'fetch');
    await expect(offlineFetch()).rejects.toThrow('offline');
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  test('the registry falls back to the bundled floor and no request is made', async () => {
    const spy = vi.spyOn(globalThis, 'fetch');
    const registry = await createLobbyTrust(empty(), { ARCHIPELIA_OFFLINE: '1' }).registry();
    expect(registry).toBeDefined();
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  test('with no cached trusted root, proof checks fail with the offline reason', async () => {
    const trust = createLobbyTrust(empty(), { ARCHIPELIA_OFFLINE: '1' });
    const run = trust.verifyProof('0'.repeat(64), {} as never, {} as never);
    await expect(run).rejects.toThrow('offline');
  });
});
