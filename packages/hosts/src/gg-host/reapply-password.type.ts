/* @layer core @kind types */
import type { GgClient } from '../archipelago-gg/client.type';
import type { LineSource } from './wait-for-line.type';

type RoomPassword = { client: GgClient; lines: LineSource; room: string; password: string; timeoutMs: number };

export type { RoomPassword };
