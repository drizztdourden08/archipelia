/* @layer core @kind logic */
import type { GgClient } from '../archipelago-gg/client.type';
import { isRoomAsleep } from './room-asleep';

const waitForRoomStop = async (client: GgClient, room: string, everyMs: number, timeoutMs: number) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (isRoomAsleep(await client.roomStatus(room), Date.now())) return true;
    await new Promise((resolve) => setTimeout(resolve, everyMs));
  }
  return false;
};

export { waitForRoomStop };
