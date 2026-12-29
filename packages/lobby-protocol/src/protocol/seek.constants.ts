/* @layer protocol @kind config */

const LIVE_CAPABILITY = 'live.v1';
const ROUNDS_CAPABILITY = 'rounds.v1';
const SECRET_PLACE_CAPABILITY = 'place.secret.v1';
const PICTURE_CAPABILITY = 'picture.v1';
const SEEK_CAPABILITY = 'seek.v1';

const ROUND_PHASES = ['hiding', 'seeking', 'revealing', 'over'] as const;
const CLAIM_STATES = ['claimed', 'confirmed', 'denied'] as const;
const HIDER_VERDICTS = ['revealed', 'unrevealed', 'absent'] as const;
const FIND_SOURCES = ['reveal', 'hider', 'unrevealed'] as const;
const PICTURE_MIMES = ['image/png', 'image/jpeg', 'image/webp'] as const;
const PLACE_MODES = ['commit', 'seal'] as const;
const PLACE_MODE_OPTION = 'placeMode';
const PLACE_MODE_DEFAULT = 'commit';
const HIDER_MOVES_OPTION = 'hiderMoves';
const FIND_RANGE_OPTION = 'findRange';
const PLACE_COORDINATE_MAX = 1000000000;
const CLAIM_MIN_INTERVAL_MS = 2000;
const PLACE_CHANGE_MIN_INTERVAL_MS = 2000;

const ROUND_HIDERS_MAX = 8;
const ROUND_MS_MAX = 24 * 60 * 60 * 1000;
const PLACE_MAX = 256;
const SALT_MIN = 16;
const SALT_MAX = 128;
const ROUND_ROWS_MAX = 256;
const ROUND_CLAIMS_MAX = ROUND_ROWS_MAX * ROUND_HIDERS_MAX;

const PICTURE_MAX_BYTES = 20480;
const PICTURE_BASE64_MAX = Math.ceil(PICTURE_MAX_BYTES / 3) * 4;
const PICTURE_MIN_INTERVAL_MS = 100;
const PICTURE_SIDE_MAX = 4096;

const LIVE_FRAME_MAX_BYTES = 512;
const LIVE_BASE64_MAX = Math.ceil(LIVE_FRAME_MAX_BYTES / 3) * 4;
const LIVE_FRAMES_PER_SECOND = 30;
const LIVE_WINDOW_MS = 1000;
const LIVE_PLACE_MAX = 64;

const SEEK_OPTIONS = {
  seekersSeeSeekers: 'seekersSeeSeekers',
  hidersSeeSeekers: 'hidersSeeSeekers',
  seekersSeeHiders: 'seekersSeeHiders',
} as const;

const SEEK_OPTION_DEFAULTS = { seekersSeeSeekers: true, hidersSeeSeekers: false, seekersSeeHiders: true } as const;

export {
  CLAIM_MIN_INTERVAL_MS,
  CLAIM_STATES,
  FIND_RANGE_OPTION,
  FIND_SOURCES,
  HIDER_MOVES_OPTION,
  HIDER_VERDICTS,
  LIVE_BASE64_MAX,
  LIVE_CAPABILITY,
  LIVE_FRAME_MAX_BYTES,
  LIVE_FRAMES_PER_SECOND,
  LIVE_PLACE_MAX,
  LIVE_WINDOW_MS,
  PICTURE_BASE64_MAX,
  PICTURE_CAPABILITY,
  PICTURE_MAX_BYTES,
  PICTURE_MIMES,
  PICTURE_MIN_INTERVAL_MS,
  PICTURE_SIDE_MAX,
  PLACE_CHANGE_MIN_INTERVAL_MS,
  PLACE_COORDINATE_MAX,
  PLACE_MAX,
  PLACE_MODE_DEFAULT,
  PLACE_MODE_OPTION,
  PLACE_MODES,
  ROUND_CLAIMS_MAX,
  ROUND_HIDERS_MAX,
  ROUND_MS_MAX,
  ROUND_PHASES,
  ROUND_ROWS_MAX,
  ROUNDS_CAPABILITY,
  SALT_MAX,
  SALT_MIN,
  SECRET_PLACE_CAPABILITY,
  SEEK_CAPABILITY,
  SEEK_OPTION_DEFAULTS,
  SEEK_OPTIONS,
};
