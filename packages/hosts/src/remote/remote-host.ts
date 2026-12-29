/* @layer core @kind logic */
import type { Endpoint } from '@archipelia/model';
import type { RemoteHostOptions, SshSession } from './remote.type';
import type { HostResume, HostStart, SessionHost } from '../session-host.type';
import { connectSsh } from './connect-ssh';
import { createRedactingHub } from '../gg-host/redacting-hub';
import type { PlaceSeed, Run } from './remote-host.type';
import { assertRoomKept } from './assert-room-kept';
import { consoleScript } from './console-script';
import { launchRoom } from './launch-room';
import { mustExec } from './must-exec';
import { placeRoom } from './place-room';
import { prepareScript } from './prepare-script';
import { stopScript } from './stop-script';
import { settingsYaml } from './session-settings';
import { shellQuote } from './shell-quote';

const createRemoteHost = (options: RemoteHostOptions): SessionHost => {
  const { entry, credentials, onHostKey, connect = connectSsh, hostingTimeoutMs = 120000, stopWaitSeconds = 15 } = options;
  const hub = createRedactingHub();
  let session: SshSession | undefined;
  let run: Run | undefined;

  const ensureSession = async () => {
    if (!session?.isOpen()) session = await connect({ entry, credentials, onHostKey });
    return session;
  };

  const halt = async ({ layout, systemd, tail }: Run) => {
    const ssh = await ensureSession();
    const { code } = await ssh.exec(stopScript(layout, stopWaitSeconds, systemd));
    tail?.close();
    if (code !== 0) throw new Error(`the server did not stop (exit ${code})`);
  };

  const host = async (input: HostResume, place: PlaceSeed): Promise<Endpoint> => {
    if (run) throw new Error('this host is already running');
    const ssh = await ensureSession();
    const { current, probe } = await placeRoom(ssh, entry, input, place);
    run = current;
    try {
      await ssh.writeFile(current.layout.settings, settingsYaml(input.password), 0o600);
      const port = await launchRoom({ ssh, current, probe, server: input.server, entry, hub, timeoutMs: hostingTimeoutMs, previousPort: input.previous?.port });
      return { host: entry.host, port };
    } catch (error) {
      await halt(current).catch(() => undefined);
      run = undefined;
      throw error;
    } finally {
      await ssh.exec(`rm -f ${shellQuote(current.layout.settings)}`).catch(() => undefined);
    }
  };

  const start = (input: HostStart) => host(input, async (ssh, layout) => {
    await mustExec(ssh, prepareScript(layout), 'preparing the session folder');
    await ssh.upload(input.seedFile, layout.zip);
  });

  const resume = (input: HostResume) => host(input, async (ssh, layout) => {
    await assertRoomKept(ssh, layout, hub.push);
    await mustExec(ssh, prepareScript(layout), 'preparing the session folder');
  });

  const command = async (cmd: string) => {
    if (!run) throw new Error('the server is not running');
    await mustExec(await ensureSession(), consoleScript(run.layout, cmd), 'sending the command');
  };

  const stop = async () => {
    const current = run;
    if (!current) return;
    try {
      await halt(current);
    } finally {
      run = undefined;
      session?.end();
      session = undefined;
    }
  };

  return { kind: 'remote', start, resume, command, onLog: hub.subscribe, stop };
};

export { createRemoteHost };
