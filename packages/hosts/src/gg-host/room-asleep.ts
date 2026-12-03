/* @layer core @kind logic */
import type { RoomStatus } from '../archipelago-gg/archipelago-gg.type';

const isRoomAsleep = ({ last_activity, timeout }: RoomStatus, now: number) => Date.parse(last_activity) + timeout * 1000 < now;

export { isRoomAsleep };
