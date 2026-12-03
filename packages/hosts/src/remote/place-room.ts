/* @layer core @kind logic */
import { basename } from 'node:path';
import type { ServerEntry } from '@archipelia/model';
import type { SshSession } from './remote.type';
import type { HostProbe } from './host-probe.type';
import type { HostStart } from '../session-host.type';
import type { PlaceSeed, Run } from './remote-host.type';
import { mustExec } from './must-exec';
import { parseProbe } from './parse-probe';
import { probeScript } from './probe-script';
import { remoteLayout } from './remote-layout';

const assertLaunchable = ({ python, multiServer, apPath }: HostProbe) => {
  if (!python) throw new Error('python3 was not found on the server');
  if (!multiServer) throw new Error(`no MultiServer.py in ${apPath} on the server`);
};

const placeRoom = async (ssh: SshSession, entry: ServerEntry, input: HostStart, place: PlaceSeed) => {
  const probe = parseProbe(await mustExec(ssh, probeScript(entry.apPath, entry.gamePort), 'probing the server'));
  assertLaunchable(probe);
  const current: Run = { layout: remoteLayout(probe.apPath, input.sessionId, basename(input.seedFile)), systemd: probe.systemd && probe.linger };
  await place(ssh, current.layout);
  return { current, probe };
};

export { placeRoom };
