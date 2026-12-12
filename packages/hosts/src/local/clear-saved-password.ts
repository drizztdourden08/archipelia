/* @layer core @kind logic */
import type { ChildProcess } from 'node:child_process';
import type { LogHub } from './log-hub.type';
import { CLEAR_PASSWORD, CLEAR_TIMEOUT_MS, PASSWORD_CLEARED, STILL_LOCKED } from './local-host.constants';

const clearSavedPassword = (child: ChildProcess, hub: LogHub) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      hub.push(STILL_LOCKED);
      resolve();
    }, CLEAR_TIMEOUT_MS);
    hub.subscribe(({ text }) => {
      if (!PASSWORD_CLEARED.test(text)) return;
      clearTimeout(timer);
      resolve();
    });
    child.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`MultiServer exited with code ${code} while clearing its saved password`));
    });
    child.stdin?.write(`${CLEAR_PASSWORD}\n`);
  });

export { clearSavedPassword };
