/* @layer core @kind logic */
import type { ChildProcess } from 'node:child_process';
import { waitForLine } from '../gg-host/wait-for-line';
import { HOSTING, LISTEN_TIMEOUT_MS, LISTENING } from './local-host.constants';
import type { LogHub } from './log-hub.type';

const exitedEarly = (child: ChildProcess) =>
  new Promise<never>((_resolve, reject) => {
    child.once('exit', (code) => reject(new Error(`MultiServer exited with code ${code} before hosting`)));
    child.once('error', reject);
  });

const waitForListening = async (child: ChildProcess, hub: LogHub) => {
  const stopper = new AbortController();
  const wait = { timeoutMs: LISTEN_TIMEOUT_MS, signal: stopper.signal };
  const announced = waitForLine(hub, { ...wait, pattern: HOSTING, what: 'MultiServer to start hosting' });
  const listening = waitForLine(hub, { ...wait, pattern: LISTENING, what: 'MultiServer to listen on its port' });
  try {
    const [hosting, bound] = await Promise.race([Promise.all([announced, listening]), exitedEarly(child)]);
    return { port: Number(bound[1]), locked: Boolean(hosting[2]) };
  } finally {
    stopper.abort();
  }
};

export { waitForListening };
