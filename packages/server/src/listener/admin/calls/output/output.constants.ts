/* @layer core @kind config */
const CHUNK_MAX = 1024 * 1024;

const SPOILER_FILE = /_Spoiler\.txt$/;

const SAVE_FILE = /\.apsave$/;

const PLAIN_NAME = /^[\w][\w .-]*$/;

const GENERATE_LOG = 'generate.log';

const SERVER_LOG = 'server.log';

const SLOT_PREFIX = 'slots/';

export { CHUNK_MAX, GENERATE_LOG, PLAIN_NAME, SAVE_FILE, SERVER_LOG, SLOT_PREFIX, SPOILER_FILE };
