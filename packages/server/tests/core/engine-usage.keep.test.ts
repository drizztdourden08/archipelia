/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import type { SessionHost } from '@archipelia/hosts';
import { createEngineUsage } from '../../src/core/engine/engine-usage';

const fakeHost = () => {
  const exits: Array<() => void> = [];
  const host: SessionHost = {
    kind: 'local',
    start: vi.fn(),
    resume: vi.fn(),
    command: vi.fn(),
    onLog: () => () => undefined,
    onExit: (listener) => void exits.push(listener),
    stop: vi.fn(),
  };
  return { host, exits };
};

describe('K1 a watched local host', { tags: ['critical'] }, () => {
  test('still reports its own exit, so the run is marked stopped', async () => {
    const { host, exits } = fakeHost();
    const watched = await createEngineUsage().watch(() => Promise.resolve(host))({ kind: 'local' } as never, { id: 'e1' } as never);
    const stopped = vi.fn();
    watched.onExit?.(stopped);
    exits.forEach((listener) => listener());
    expect(stopped).toHaveBeenCalledTimes(1);
  });
});
