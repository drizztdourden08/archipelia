/* @layer core @kind logic */
import type { RoomLaunch } from './remote-host.type';
import { launchScript } from './launch-script';
import { mustExec } from './must-exec';
import { tailScript } from './tail-script';
import { serverArgs } from '../local/server-args';
import { waitForHosting } from './hosting-wait';
import { installRequirements } from './install-requirements';
import { claimRemotePort } from './claim-remote-port';

const launchRoom = async ({ ssh, current, probe, server, entry, hub, timeoutMs, previousPort }: RoomLaunch) => {
  await installRequirements({ ssh, layout: current.layout, python: probe.python, version: probe.apVersion, push: hub.push });
  const { port, release } = await claimRemotePort({ ssh, entry, python: probe.python, preferred: previousPort });
  try {
    const since = Date.now();
    const args = serverArgs(server, port, '0.0.0.0');
    await mustExec(ssh, launchScript({ layout: current.layout, python: probe.python, args, systemd: current.systemd }), 'starting MultiServer');
    current.tail = await ssh.stream(tailScript(current.layout), hub.push);
    await waitForHosting(hub, current.tail, timeoutMs, since);
    return port;
  } finally {
    release();
  }
};

export { launchRoom };
