/* @layer core @kind logic */
import type { RoomHalt } from './halt-room.type';
import { GG_RESUME_TEXT } from './gg-resume.constants';
import { waitForRoomStop } from './room-stopped';

const haltRoom = async ({ client, room, everyMs, timeoutMs, poller, log }: RoomHalt) => {
  await client.command(room, '/exit');
  const stopped = await waitForRoomStop(client, room, everyMs, timeoutMs);
  await poller?.drain();
  if (!stopped) log(GG_RESUME_TEXT.unconfirmed(timeoutMs));
};

export { haltRoom };
