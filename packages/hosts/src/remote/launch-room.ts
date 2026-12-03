/* @layer core @kind logic */
import type { RoomLaunch } from './remote-host.type';
import { launchScript } from './launch-script';
import { mustExec } from './must-exec';
import { tailScript } from './tail-script';
import { serverArgs } from '../local/server-args';
import { waitForHosting } from './hosting-wait';
import { installRequirements } from './install-requirements';

const launchRoom = async ({ ssh, current, probe, server, entry, hub, timeoutMs }: RoomLaunch) => {
  await installRequirements({ ssh, layout: current.layout, python: probe.python, version: probe.apVersion, push: hub.push });
  const since = Date.now();
  const args = serverArgs(server, entry.gamePort, '0.0.0.0');
  await mustExec(ssh, launchScript({ layout: current.layout, python: probe.python, args, systemd: current.systemd }), 'starting MultiServer');
  current.tail = await ssh.stream(tailScript(current.layout), hub.push);
  await waitForHosting(hub, current.tail, timeoutMs, since);
};

export { launchRoom };
