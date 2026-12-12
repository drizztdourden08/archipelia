/* @layer core @kind logic */
import type { LanInterface } from './network-ports.type';
import { rankLanInterfaces } from './rank-lan-interfaces';
import type { NamedInterfaces } from './rank-lan-interfaces.type';

const lanInterfacesOf = (all: NamedInterfaces): LanInterface[] => {
  const ranked = rankLanInterfaces(all);
  const real = ranked.filter((entry) => !entry.virtual);
  return (real.length > 0 ? real : ranked).map(({ address, netmask }) => ({ address, netmask }));
};

export { lanInterfacesOf };
