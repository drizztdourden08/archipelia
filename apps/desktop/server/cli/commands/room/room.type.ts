/* @layer server @kind types */
import type { AdminLobby } from '@archipelia/model';

type LogLine = { at?: number; line: string };

type RoomWait = { done: Promise<AdminLobby | null>; stop: () => void };

export type { LogLine, RoomWait };
