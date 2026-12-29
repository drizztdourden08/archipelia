/* @layer core @kind logic */
import type { ChildProcess } from 'node:child_process';
import { LISTEN_TIMEOUT_MS } from './local-host.constants';
import type { LogHub } from './log-hub.type';
import { waitForRoomLines } from './wait-for-room-lines';

const exitedEarly = (child: ChildProcess) =>
  new Promise<never>((_resolve, reject) => {
    child.once('exit', (code) => reject(new Error(`MultiServer exited with code ${code} before hosting`)));
    child.once('error', reject);
  });

const waitForListening = async (child: ChildProcess, hub: LogHub) => {
  const [hosting, bound] = await waitForRoomLines(hub, exitedEarly(child), { timeoutMs: LISTEN_TIMEOUT_MS });
  return { port: Number(bound[1]), locked: Boolean(hosting[2]) };
};

export { waitForListening };
