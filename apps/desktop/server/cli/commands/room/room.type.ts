/* @layer server @kind types */
import type { AdminLobby } from '@archipelia/model';

type LogLine = { at?: number; line: string };

type RoomWait = { done: Promise<AdminLobby | null>; stop: () => void };

type RoomOutcome = { view: AdminLobby | null; address: string | null; problem: string | null };

export type { LogLine, RoomOutcome, RoomWait };
