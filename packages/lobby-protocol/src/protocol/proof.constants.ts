/* @layer protocol @kind config */

const IDENTITY_ALGORITHMS = ['ed25519'] as const;
const IDENTITY_STATES = ['none', 'pending', 'verified', 'failed'] as const;
const IDENTITY_CAPABILITY = 'identity.v1';
const SIGNATURE_CONTEXT = 'archipelia-lobby/2';

const BUILD_CAPABILITY = 'build.v1';
const ANDROID_KEY_CAPABILITY = 'build.android-key.v1';
const BUILD_METHODS = ['ranges', 'android-key'] as const;
const BUILD_OUTCOMES = ['pending', 'official', 'unknown', 'failed'] as const;
const BUILD_RULES = ['any', 'not-failed', 'official'] as const;
const DEFAULT_BUILD_RULE = 'any';
const BUILD_PLATFORMS = ['windows', 'linux', 'macos', 'android'] as const;
const BUILD_RANGES_MAX = 16;
const BUILD_RANGE_BYTES_MAX = 1048576;
const BUILD_FILE_MAX = 256;
const BUILD_DEADLINE_MS_MAX = 30000;
const CERT_CHAIN_MAX = 8;
const CERT_BASE64_MAX = 16384;
const ANDROID_SIGNERS_MAX = 8;

const RESERVED_CAPABILITIES = {
  runLog: 'runlog.v1',
  live: 'live.v1',
  events: 'events.v1',
  rounds: 'rounds.v1',
  secretPlace: 'place.secret.v1',
  picture: 'picture.v1',
  seek: 'seek.v1',
} as const;

const RESERVED_PLAYS = ['seek'] as const;

export {
  ANDROID_KEY_CAPABILITY,
  ANDROID_SIGNERS_MAX,
  BUILD_CAPABILITY,
  BUILD_DEADLINE_MS_MAX,
  BUILD_FILE_MAX,
  BUILD_METHODS,
  BUILD_OUTCOMES,
  BUILD_PLATFORMS,
  BUILD_RANGE_BYTES_MAX,
  BUILD_RANGES_MAX,
  BUILD_RULES,
  CERT_BASE64_MAX,
  CERT_CHAIN_MAX,
  DEFAULT_BUILD_RULE,
  IDENTITY_ALGORITHMS,
  IDENTITY_CAPABILITY,
  IDENTITY_STATES,
  RESERVED_CAPABILITIES,
  RESERVED_PLAYS,
  SIGNATURE_CONTEXT,
};
