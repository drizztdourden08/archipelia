/* @layer electron-main @kind logic */
import type { Client } from 'archipelago.js';
import type { ReviewJoinRequest, ReviewJoinResult } from '../../../src/review/review-join.type';
import { joinReviewRoom } from './join-review-room';

const createReviewRoom = (passwordOf: (runName: string) => Promise<string | undefined>) => {
  let client: Client | null = null;

  const leave = () => {
    client?.socket.disconnect();
    client = null;
  };

  const join = async ({ port, runName }: ReviewJoinRequest): Promise<ReviewJoinResult> => {
    leave();
    try {
      client = await joinReviewRoom(port, await passwordOf(runName));
      return { ok: true, failure: '', checked: client.room.checkedLocations.length };
    } catch (error) {
      return { ok: false, failure: error instanceof Error ? error.message : String(error), checked: 0 };
    }
  };

  return { join, leave };
};

export { createReviewRoom };
