/* @layer renderer-app @kind config */
import type { LiveRoomData, LiveRoomRetry } from './live-room-store.type';

const TRACKER_TAGS = ['Tracker', 'NoText'];

const NO_RETRY: LiveRoomRetry = { retryAt: null, attempt: 0, attempts: 0, retrying: false };

const IDLE: LiveRoomData = {
  sessionId: null, phase: 'idle', error: null, players: [], names: {}, statuses: {}, hints: [], watched: [], passwordRequired: false, ...NO_RETRY,
};

const LIVE_FAILED = 'Could not connect to the room.';

const LIVE_LOST = 'The room stopped answering.';

const ROOM_REFUSED = 'The room refused the password this app holds for it.';

export { IDLE, LIVE_FAILED, LIVE_LOST, NO_RETRY, ROOM_REFUSED, TRACKER_TAGS };
