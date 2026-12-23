/* @layer electron-main @kind types */
import type { Client } from 'archipelago.js';
import type { Session } from '@archipelia/model';
import type { LiveRoomSnapshot, LiveRoomTarget, RoomPlayer } from '@archipelia/sessions/live-room';
import type { createRoomRetryTimer } from './room-retry-timer';

type LiveRoomPatch = Partial<LiveRoomSnapshot>;

type LiveRoomSet = (patch: LiveRoomPatch | ((state: LiveRoomSnapshot) => LiveRoomPatch)) => void;

type RoomLog = (message: string, level?: 'error') => void;

type WatchRoomOptions = {
  sessionId: string;
  room: Client;
  set: LiveRoomSet;
  current: () => boolean;
  onLost: () => void;
  counts: (players: RoomPlayer[], skip: number) => void;
};

type CountsInput = {
  url: string;
  password: string;
  players: readonly RoomPlayer[];
  skip: number;
  set: LiveRoomSet;
  current: () => boolean;
  track: (room: Client) => void;
};

type RoomLink = {
  client: Client | null;
  counters: Client[];
  generation: number;
  wanted: { target: LiveRoomTarget; password: string } | null;
  tried: number;
};

type RoomWatchContext = {
  sessionId: string;
  createClient: () => Client;
  log: RoomLog;
  timer: ReturnType<typeof createRoomRetryTimer>;
  link: RoomLink;
  get: () => LiveRoomSnapshot;
  set: LiveRoomSet;
};

type RoomWatchDeps = {
  sessionId: string;
  createClient: () => Client;
  publish: (snapshot: LiveRoomSnapshot) => void;
  log: RoomLog;
};

type RoomWatch = {
  open: (target: LiveRoomTarget, password: string) => void;
  givePassword: (password: string) => void;
  retry: () => void;
  close: () => void;
  snapshot: () => LiveRoomSnapshot;
};

type HeldRoom = { holders: Set<number>; watch: RoomWatch; key: string };

type LiveRoomDeps = {
  runOf: (sessionId: string) => Promise<Session | null | undefined>;
  passwordOf: (ref: string) => Promise<string | null | undefined>;
  emit: (holder: number, snapshot: LiveRoomSnapshot) => void;
  log: RoomLog;
  createClient: () => Client;
};

export type { CountsInput, HeldRoom, LiveRoomDeps, LiveRoomSet, RoomLink, RoomWatch, RoomWatchContext, RoomWatchDeps, WatchRoomOptions };
