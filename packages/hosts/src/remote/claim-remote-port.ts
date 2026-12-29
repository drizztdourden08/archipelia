/* @layer core @kind logic */
import { freePortsScript } from './free-ports-script';
import { mustExec } from './must-exec';
import type { PortRequest } from './remote-host.type';
import { remotePorts } from './remote-ports';
import { FREE_PORT } from './remote-ports.constants';

const claimed = new Set<string>();

const claimRemotePort = async ({ ssh, entry, python, preferred }: PortRequest) => {
  const ports = remotePorts(entry, preferred);
  const output = await mustExec(ssh, freePortsScript(python, ports), 'looking for a free port');
  const free = [...output.matchAll(FREE_PORT)].map((match) => Number(match[1]));
  const port = free.find((candidate) => !claimed.has(`${entry.host}:${candidate}`));
  if (port === undefined) throw new Error(`no port from ${entry.gamePort} to ${Math.max(...ports)} is free on the server`);
  const key = `${entry.host}:${port}`;
  claimed.add(key);
  const release = () => {
    claimed.delete(key);
  };
  return { port, release };
};

export { claimRemotePort };
