/* @layer core @kind types */
import type { HintView, LiveRoomPhase, RoomNames, RoomPlayer, WatchedChecks } from './live-room.type';
import type { PasswordNeed } from './room-password-need.type';

type LiveRoomRetry = {
  retryAt: number | null;
  attempt: number;
  attempts: number;
  retrying: boolean;
};

type LiveRoomSnapshot = LiveRoomRetry & {
  sessionId: string | null;
  phase: LiveRoomPhase;
  error: string | null;
  players: RoomPlayer[];
  names: RoomNames;
  statuses: Record<string, unknown>;
  hints: HintView[];
  watched: WatchedChecks[];
  passwordNeed: PasswordNeed;
};

export type { LiveRoomRetry, LiveRoomSnapshot };
