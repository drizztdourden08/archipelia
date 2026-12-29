/* @layer core @kind logic */
import type { ChildProcess } from 'node:child_process';
import { spawnPython } from '@archipelia/engine';
import { once } from 'node:events';
import { clearSavedPassword } from './clear-saved-password';
import { createLogHub } from './log-hub';
import { ALL_INTERFACES } from '../servers/host-binding.constants';
import type { LocalHostOptions } from './local-host.type';
import type { HostStart, SessionHost } from '../session-host.type';
import { removeSessionSettings } from './remove-session-settings';
import { writeSessionSettings } from './write-session-settings';
import { serverArgs } from './server-args';
import { waitForListening } from './wait-for-listening';

const createLocalHost = ({ runtime, port, bindHost = ALL_INTERFACES, advertiseHost, stopTimeoutMs = 10000 }: LocalHostOptions): SessionHost => {
  const hub = createLogHub();
  let child: ChildProcess | undefined;

  const start = async ({ sessionDir, seedFile, server, password, signal }: HostStart) => {
    if (child) throw new Error('this host is already running');
    await writeSessionSettings(sessionDir, password);
    const args = [runtime.multiServer, seedFile, ...serverArgs(server, port, bindHost)];
    child = spawnPython(runtime, { args, cwd: sessionDir, onLine: hub.push, keepStdin: true, signal });
    try {
      const { port: openPort, locked } = await waitForListening(child, hub);
      if (locked && !password) await clearSavedPassword(child, hub);
      return { host: advertiseHost, port: openPort };
    } finally {
      await removeSessionSettings(sessionDir);
    }
  };

  const command = (cmd: string) => {
    if (!child?.stdin?.writable) return Promise.reject(new Error('the server is not running'));
    child.stdin.write(`${cmd}\n`);
    return Promise.resolve();
  };

  const stop = async () => {
    const running = child;
    if (running?.exitCode !== null || running.signalCode !== null) {
      child = undefined;
      return;
    }
    const exited = once(running, 'exit');
    running.stdin?.write('/exit\n');
    const timer = setTimeout(() => running.kill(), stopTimeoutMs);
    await exited;
    clearTimeout(timer);
    child = undefined;
  };

  const onExit = (listener: () => void) => {
    child?.once('exit', listener);
  };

  return { kind: 'local', start, resume: start, command, onLog: hub.subscribe, onExit, stop };
};

export { createLocalHost };
