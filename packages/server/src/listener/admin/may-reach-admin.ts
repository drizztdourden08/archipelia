/* @layer core @kind logic */
import { LOOPBACK_ADDRESSES } from '../listener.constants';
import type { Peer } from '../listener.type';

const mayReachAdmin = ({ address, secure }: Peer, homeOnly: boolean): boolean => LOOPBACK_ADDRESSES.includes(address) || (secure && !homeOnly);

export { mayReachAdmin };
