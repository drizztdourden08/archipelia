/* @layer core @kind logic */
import type { RoomWake } from './wake-room.type';
import { HOSTING } from '../remote/hosting-wait.constants';
import { GG_RESUME_TEXT } from './gg-resume.constants';
import { isRoomAsleep } from './room-asleep';
import { waitForLine } from './wait-for-line';

const wakeRoom = async ({ client, lines, room, timeoutMs, signal }: RoomWake): Promise<number> => {
  const status = await client.roomStatus(room);
  if (!isRoomAsleep(status, Date.now()) && status.last_port > 0) return status.last_port;
  const stopper = new AbortController();
  const woke = waitForLine(lines, {
    pattern: HOSTING, timeoutMs, what: GG_RESUME_TEXT.waking, since: Date.now(), signal: signal ? AbortSignal.any([signal, stopper.signal]) : stopper.signal,
  });
  try {
    await client.touch(room);
    return Number((await woke)[1]);
  } finally {
    stopper.abort();
    woke.catch(() => undefined);
  }
};

export { wakeRoom };
