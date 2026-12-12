/* @layer core @kind logic */
import { networkInterfaces } from 'node:os';
import { lanInterfacesOf } from '../network/ports/lan-interfaces-of';
import { LOOPBACK } from './node-lan-host.constants';

const nodeLanHost = (): string => lanInterfacesOf(networkInterfaces())[0]?.address ?? LOOPBACK;

export { nodeLanHost };
