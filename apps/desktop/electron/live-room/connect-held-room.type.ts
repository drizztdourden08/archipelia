/* @layer electron-main @kind types */
import type { HeldRoom, LiveRoomDeps } from './live-room.type';

type HeldConnect = {
  deps: LiveRoomDeps;
  sessionId: string;
  held: HeldRoom;
  typed: ReadonlyMap<string, string>;
  stillHeld: () => boolean;
};

export type { HeldConnect };
