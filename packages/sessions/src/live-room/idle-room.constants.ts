/* @layer core @kind config */
import type { LiveRoomRetry, LiveRoomSnapshot } from './live-room-snapshot.type';

const NO_RETRY: LiveRoomRetry = { retryAt: null, attempt: 0, attempts: 0, retrying: false };

const IDLE_ROOM: LiveRoomSnapshot = {
  sessionId: null, phase: 'idle', error: null, players: [], names: {}, statuses: {}, hints: [], watched: [], passwordNeed: 'none', ...NO_RETRY,
};

export { IDLE_ROOM, NO_RETRY };
