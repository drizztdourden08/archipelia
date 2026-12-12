/* @layer core @kind logic */
import { networkInterfaces } from 'node:os';
import { lanInterfacesOf } from './lan-interfaces-of';
import type { LanInterface } from './network-ports.type';

const listLanInterfaces = (): LanInterface[] => lanInterfacesOf(networkInterfaces());

export { listLanInterfaces };
