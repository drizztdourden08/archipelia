/* @layer core @kind logic */
import { DEFAULT_PORT_COUNT, PORT_BOUNDS } from '@archipelia/model';
import type { ServerEntry } from '@archipelia/model';

const remotePorts = ({ gamePort, portCount = DEFAULT_PORT_COUNT }: ServerEntry, preferred?: number) => {
  const length = Math.max(1, Math.min(portCount, PORT_BOUNDS.max - gamePort + 1));
  const ports = Array.from({ length }, (_value, offset) => gamePort + offset);
  return preferred !== undefined && ports.includes(preferred) ? [preferred, ...ports.filter((port) => port !== preferred)] : ports;
};

export { remotePorts };
