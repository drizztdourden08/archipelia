/* @layer core @kind logic */
import type { NetworkInterfaceInfo } from 'node:os';
import { isVirtualAdapter } from './is-virtual-adapter';
import { LINK_LOCAL_PREFIX } from './virtual-adapter.constants';
import type { LanInterface } from './network-ports.type';

type NamedInterfaces = Record<string, NetworkInterfaceInfo[] | undefined>;

type Ranked = LanInterface & { virtual: boolean };

const rankLanInterfaces = (all: NamedInterfaces): Ranked[] => {
  const usable = Object.entries(all)
    .flatMap(([name, list]) => (list ?? []).map((entry) => ({ entry, virtual: isVirtualAdapter(name, entry.mac) })))
    .filter(({ entry }) => entry.family === 'IPv4' && !entry.internal && !entry.address.startsWith(LINK_LOCAL_PREFIX))
    .map(({ entry, virtual }) => ({ address: entry.address, netmask: entry.netmask, virtual }));
  return [...usable.filter((entry) => !entry.virtual), ...usable.filter((entry) => entry.virtual)];
};

export { rankLanInterfaces };
export type { NamedInterfaces, Ranked };
