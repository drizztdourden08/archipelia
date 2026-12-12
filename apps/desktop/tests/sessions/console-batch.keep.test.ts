/* @layer tests @kind test */
import { describe, expect, test, vi } from 'vitest';
import { batchLinesOf } from '../../src/views/SessionDashboard/behavior/batch-lines';
import { batchLabel } from '../../src/views/SessionDashboard/behavior/batch-label';
import { runBatch } from '../../src/views/SessionDashboard/behavior/run-batch';
import type { BatchDeps } from '../../src/views/SessionDashboard/behavior/batch.type';

const depsOf = (over: Partial<BatchDeps> = {}): BatchDeps => ({
  send: vi.fn(() => Promise.resolve(true)),
  confirm: vi.fn(() => Promise.resolve(true)),
  waitReply: vi.fn(() => Promise.resolve()),
  stopped: () => false,
  onProgress: vi.fn(),
  ...over,
});

describe('K1 console batch', { tags: ['critical'] }, () => {
  test('each non-empty line is its own trimmed command', () => {
    expect(batchLinesOf(' /a \r\n\n/b\r/c\n  ')).toEqual(['/a', '/b', '/c']);
  });

  test('lines run one after another and each waits for its reply', async () => {
    const order: string[] = [];
    const deps = depsOf({
      send: (line) => { order.push(`send ${line}`); return Promise.resolve(true); },
      waitReply: () => { order.push('reply'); return Promise.resolve(); },
    });
    const result = await runBatch(['/a', '/b'], deps);
    expect(order).toEqual(['send /a', 'reply', 'send /b', 'reply']);
    expect(result).toMatchObject({ done: 2, total: 2, failed: 0, finished: true });
  });

  test('a failed line is counted and the batch carries on', async () => {
    const send = vi.fn((line: string) => Promise.resolve(line !== '/b'));
    const waitReply = vi.fn(() => Promise.resolve());
    const result = await runBatch(['/a', '/b', '/c'], depsOf({ send, waitReply }));
    expect(send).toHaveBeenCalledTimes(3);
    expect(waitReply).toHaveBeenCalledTimes(2);
    expect(result.failed).toBe(1);
  });

  test('a declined confirm skips that line only', async () => {
    const send = vi.fn(() => Promise.resolve(true));
    const result = await runBatch(['/a', '/b'], depsOf({ send, confirm: (line) => Promise.resolve(line !== '/a') }));
    expect(send).toHaveBeenCalledTimes(1);
    expect(result).toMatchObject({ declined: 1, done: 2 });
  });

  test('stop ends the rest of the batch', async () => {
    let stop = false;
    const send = vi.fn(() => { stop = true; return Promise.resolve(true); });
    const result = await runBatch(['/a', '/b', '/c'], depsOf({ send, stopped: () => stop }));
    expect(send).toHaveBeenCalledTimes(1);
    expect(result).toMatchObject({ done: 1, stopped: true });
    expect(batchLabel(result)).toBe('Stopped at 1 of 3');
  });

  test('the label reads like 3 of 12', () => {
    expect(batchLabel({ done: 3, total: 12, failed: 0, declined: 0, stopped: false, finished: false })).toBe('3 of 12');
    expect(batchLabel({ done: 12, total: 12, failed: 2, declined: 0, stopped: false, finished: true })).toBe('Done, 12 of 12, 2 failed');
  });
});
