/* @layer renderer-app @kind types */
import type { LiveRoomSnapshot } from '@archipelia/sessions/live-room';

type LiveRoomState = {
  rooms: Record<string, LiveRoomSnapshot>;
  apply: (snapshot: LiveRoomSnapshot) => void;
  forget: (sessionId: string) => void;
};

export type { LiveRoomState };
