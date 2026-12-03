/* @layer core @kind types */
import type { GgClient } from '../archipelago-gg/client.type';
import type { LineSource } from './wait-for-line.type';

type RoomWake = { client: GgClient; lines: LineSource; room: string; timeoutMs: number; signal?: AbortSignal | undefined };

export type { RoomWake };
