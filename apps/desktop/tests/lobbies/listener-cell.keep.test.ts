/* @layer tests @kind test */
import { afterEach, describe, expect, test, vi } from 'vitest';
import type { LobbyEndpoint } from '@archipelia/server';
import { createListenerCell } from '../../electron/lobbies/create-listener-cell';

const OPTIONS = { mode: 'lan', publicLookup: false } as const;

const busy = () => Object.assign(new Error('listen EADDRINUSE: address already in use :::38290'), { code: 'EADDRINUSE' });

const REACH = { mode: 'lan', advertising: false, lobbyPort: null, publicAddress: null, rooms: {}, cgnat: null } as const;

const endpointOf = (): LobbyEndpoint => ({ host: '0.0.0.0', port: 38290, secure: false, stop: () => Promise.resolve(), reach: () => ({ ...REACH, rooms: {} }) });

afterEach(() => {
  vi.useRealTimers();
});

describe('K1 the listener of the embedded lobby server', { tags: ['critical'] }, () => {
  test('retries a taken port and ends listening once it frees', async () => {
    vi.useFakeTimers();
    const logged: string[] = [];
    const listen = vi.fn().mockRejectedValueOnce(busy()).mockResolvedValue(endpointOf());
    const cell = createListenerCell({ listen, automation: false, log: (line) => logged.push(line) });
    await cell.open(OPTIONS);
    expect(cell.state()).toBe('failed');
    expect(cell.failure()).toContain('EADDRINUSE');
    expect(logged[0]).toContain('retrying in 5 s');
    await vi.advanceTimersByTimeAsync(5000);
    expect(cell.state()).toBe('listening');
    expect(cell.failure()).toBeUndefined();
    expect(logged[1]).toBe('lobby server listening on 0.0.0.0:38290');
  });

  test('leaves no timer after a stop during a pending retry', async () => {
    vi.useFakeTimers();
    const listen = vi.fn().mockRejectedValue(busy());
    const cell = createListenerCell({ listen, automation: false, log: () => undefined });
    await cell.open(OPTIONS);
    expect(vi.getTimerCount()).toBe(1);
    await cell.close();
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(120000);
    expect(listen).toHaveBeenCalledTimes(1);
  });

  test('does not retry any other error', async () => {
    vi.useFakeTimers();
    const listen = vi.fn().mockRejectedValue(new Error('EACCES'));
    const cell = createListenerCell({ listen, automation: false, log: () => undefined });
    await cell.open(OPTIONS);
    expect(vi.getTimerCount()).toBe(0);
    expect(cell.state()).toBe('failed');
  });
});
