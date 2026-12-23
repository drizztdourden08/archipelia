/* @layer electron-main @kind logic */
import { setTimeout as delay } from 'node:timers/promises';
import { LISTEN_POLL_MS } from '../../../src/review/review.constants';

const waitUntil = async (done: () => boolean | Promise<boolean>, timeoutMs: number): Promise<boolean> => {
  const deadline = performance.now() + timeoutMs;
  while (!(await done())) {
    if (performance.now() >= deadline) return false;
    await delay(LISTEN_POLL_MS);
  }
  return true;
};

export { waitUntil };
