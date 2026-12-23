/* @layer electron-main @kind logic */
import { LoginError, itemsHandlingFlags } from 'archipelago.js';
import type { Client } from 'archipelago.js';
import type { LiveRoomTarget } from '@archipelia/sessions/live-room';
import { TRACKER_TAGS } from './live-room.constants';

const loginFirst = async (room: Client, target: LiveRoomTarget, password: string): Promise<string> => {
  let lastError: unknown = new Error('No address to watch');
  for (const url of target.urls) {
    try {
      await room.login(url, target.slotName, '', { tags: TRACKER_TAGS, password, items: itemsHandlingFlags.minimal, slotData: false });
      return url;
    } catch (error) {
      if (error instanceof LoginError) throw error;
      lastError = error;
    }
  }
  throw lastError;
};

export { loginFirst };
