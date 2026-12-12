/* @layer renderer-app @kind types */
import type { Client } from 'archipelago.js';
import type { RoomPlayer } from '@archipelia/sessions/live-room';
import type { LiveRoomSet } from './live-room-store.type';

type WatchRoomOptions = {
  room: Client;
  set: LiveRoomSet;
  current: () => boolean;
  onLost: () => void;
  counts: (players: RoomPlayer[], skip: number) => void;
};

export type { WatchRoomOptions };
