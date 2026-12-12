/* @layer core @kind logic */
import { lanAddresses } from '@drizztdourden08/brock-electron/node';
import type { LanInterface } from './network-ports.type';

const listLanInterfaces = (): LanInterface[] =>
  lanAddresses()
    .filter(({ family }) => family === 'IPv4')
    .map(({ address, netmask }) => ({ address, netmask }));

export { listLanInterfaces };
