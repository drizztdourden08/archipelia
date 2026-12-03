/* @layer core @kind logic */
import { LOOPBACK_ADDRESSES } from '../../listener/listener.constants';
import { LOOPBACK_NAME, LOOPBACK_PREFIX } from './start.constants';
import type { RoomHostChoice } from './start.type';

const isLoopback = (host: string) => host === LOOPBACK_NAME || host.startsWith(LOOPBACK_PREFIX) || LOOPBACK_ADDRESSES.includes(host);

const memberRoomHost = ({ target, roomHost, publicHost, reachedHost }: RoomHostChoice): string => {
  if (target.kind !== 'local' || isLoopback(roomHost)) return roomHost;
  if (publicHost) return publicHost;
  if (reachedHost && !isLoopback(reachedHost)) return reachedHost;
  return roomHost;
};

export { memberRoomHost };
