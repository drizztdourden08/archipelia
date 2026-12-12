/* @layer core @kind logic */
import { lanAddresses } from '@drizztdourden08/brock-electron/node';
import { LOOPBACK } from './node-lan-host.constants';

const nodeLanHost = (): string => lanAddresses()[0]?.address ?? LOOPBACK;

export { nodeLanHost };
