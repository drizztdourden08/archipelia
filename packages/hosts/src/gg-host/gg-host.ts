/* @layer core @kind logic */
import type { Endpoint } from '@archipelia/model';
import type { GgHostOptions } from './gg-host.type';
import type { HostResume, HostStart, SessionHost } from '../session-host.type';
import { DEFAULT_BASE } from './gg-host.constants';
import { GG_RESUME_TEXT } from './gg-resume.constants';
import { createGgClient } from '../archipelago-gg/client';
import { createRedactingHub } from './redacting-hub';
import { createLogPoller } from './log-poller';
import type { LogPoller } from './log-poller.type';
import { haltRoom } from './halt-room';
import { logEnd } from './log-end';
import { openRoom } from './open-room';
import { PASSWORD_SET } from './room-password.constants';
import { reapplyPassword } from './reapply-password';
import { roomIdOf } from './room-id-of';
import { waitForLine } from './wait-for-line';
import { wakeRoom } from './wake-room';

const createGgHost = (options: GgHostOptions): SessionHost => {
  const { ownerId, baseUrl = DEFAULT_BASE, pollMs = 2000, passwordTimeoutMs = 20000, stopTimeoutMs = 15000, wakeTimeoutMs = 120000, fetch: request } = options;
  const client = createGgClient({ baseUrl, ownerId, fetch: request });
  const hub = createRedactingHub();
  let room: string | undefined;
  let poller: LogPoller | undefined;

  const follow = (target: string, from = 0) => {
    room = target;
    poller = createLogPoller({ client, room: target, everyMs: pollMs, onLine: hub.push, from });
  };

  const drop = () => {
    poller?.stop();
    poller = undefined;
    room = undefined;
  };

  const endpointOf = (target: string, port: number): Endpoint => ({ host: new URL(baseUrl).hostname, port, roomUrl: `${baseUrl}/room/${target}` });

  const halt = (target: string) => haltRoom({ client, room: target, everyMs: pollMs, timeoutMs: stopTimeoutMs, poller, log: hub.push });

  const start = async ({ seedFile, password, signal }: HostStart): Promise<Endpoint> => {
    if (room) throw new Error('this host is already running');
    const since = Date.now();
    const opened = await openRoom(client, seedFile, password);
    follow(opened);
    try {
      const status = await client.waitForPort(opened, signal ?? new AbortController().signal, pollMs);
      if (password) await waitForLine(hub, { pattern: PASSWORD_SET, timeoutMs: passwordTimeoutMs, what: GG_RESUME_TEXT.password, since });
      return endpointOf(opened, status.last_port);
    } catch (error) {
      await halt(opened).catch(() => undefined);
      drop();
      throw error;
    }
  };

  const resume = async ({ previous, password, signal }: HostResume): Promise<Endpoint> => {
    if (room) throw new Error('this host is already running');
    const target = roomIdOf(previous);
    await client.adoptOwner();
    follow(target, await logEnd(client, target));
    try {
      const port = await wakeRoom({ client, lines: hub, room: target, timeoutMs: wakeTimeoutMs, signal });
      if (password) await reapplyPassword({ client, lines: hub, room: target, password, timeoutMs: passwordTimeoutMs });
      return endpointOf(target, port);
    } catch (error) {
      drop();
      throw error;
    }
  };

  const command = async (cmd: string) => {
    if (!room) throw new Error('the room is not running');
    if (/[\r\n]/.test(cmd)) throw new Error('a command cannot contain a line break');
    await client.command(room, cmd);
  };

  const stop = async () => {
    if (room) await halt(room).finally(drop);
  };

  return { kind: 'archipelago-gg', start, resume, command, onLog: hub.subscribe, stop };
};

export { createGgHost };
