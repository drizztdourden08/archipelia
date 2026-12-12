/* @layer renderer-app @kind types */
import type { Client } from 'archipelago.js';
import type { RoomPlayer } from '@archipelia/sessions/live-room';
import type { LiveRoomSet } from './live-room-store.type';

type CountsInput = {
  url: string;
  password: string;
  players: readonly RoomPlayer[];
  skip: number;
  set: LiveRoomSet;
  current: () => boolean;
  track: (room: Client) => void;
};

export type { CountsInput };
