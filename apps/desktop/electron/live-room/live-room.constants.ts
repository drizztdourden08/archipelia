/* @layer electron-main @kind config */
const TRACKER_TAGS = ['Tracker', 'NoText'];

const LIVE_FAILED = 'Could not connect to the room.';

const LIVE_LOST = 'The room stopped answering.';

const ROOM_REFUSED = 'The room refused the password this app holds for it.';

const ROOM_ASKS_PASSWORD = 'The room asks for a password.';

const PUBLISH_BATCH_MS = 50;

export { LIVE_FAILED, LIVE_LOST, PUBLISH_BATCH_MS, ROOM_ASKS_PASSWORD, ROOM_REFUSED, TRACKER_TAGS };
