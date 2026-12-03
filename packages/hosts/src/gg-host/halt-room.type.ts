/* @layer core @kind types */
import type { GgClient } from '../archipelago-gg/client.type';
import type { LogPoller } from './log-poller.type';

type RoomHalt = { client: GgClient; room: string; everyMs: number; timeoutMs: number; poller: LogPoller | undefined; log: (line: string) => void };

export type { RoomHalt };
