/* @layer electron-main @kind config */
const JOINS_FILE = 'joins.json';

const FILES_DIR = 'files';

const DISPLAY_NAME_LIMIT = 32;

const SLOT_NAME_LIMIT = 16;

const FALLBACK_WORLD_VERSION = '0.0.0';

const SEMVER = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;

const APWORLD_EXTENSION = '.apworld';

const MANIFEST_NAME = 'archipelago.json';

const TEXT = {
  noEngine: 'Set up the Archipelago engine in Engine before you join a session.',
  noGame: 'That game is not installed. Add it in Games first.',
  unknownJoin: 'This join is not in the list any more.',
  badName: `A player name holds 1 to ${SLOT_NAME_LIMIT} characters.`,
  badDisplay: `Your name holds 1 to ${DISPLAY_NAME_LIMIT} characters.`,
  stopped: 'The room stopped.',
  lost: (seconds: number) => `The connection to the session was lost. Archipelia tries again in ${seconds} s.`,
  pickAnotherName: 'Forget this join and join again with another player name.',
  making: 'The host started the session. The seed is being made.',
} as const;

const JOIN_TIMING = { pingMs: 30000, idleMs: 90000, retryMs: 5000, retryMaxMs: 300000 };

const MS_PER_SECOND = 1000;

const NOT_RESUMED: readonly string[] = ['failed', 'refused', 'ended', 'started'];

const ENDING_CODES = ['refused', 'resume-invalid', 'lobby-closed'] as const;

export {
  APWORLD_EXTENSION, DISPLAY_NAME_LIMIT, ENDING_CODES, FALLBACK_WORLD_VERSION, FILES_DIR, JOINS_FILE, JOIN_TIMING, MANIFEST_NAME, MS_PER_SECOND, NOT_RESUMED, SEMVER, SLOT_NAME_LIMIT, TEXT,
};
