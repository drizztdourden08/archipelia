/* @layer core @kind config */
const HOME_PATH = '/archipelia/home';
const ROOM_PATH = /^\/archipelia\/room\/(\d{1,5})$/;
const ROOM_REQUEST_LINE = 'GET / HTTP/1.1';
const REQUEST_LINE = /^[^\r\n]*/;

const HOME_VERSION = 1;
const HOME_LABEL = 'archipelia-home/1';
const HOME_SALT_BYTES = 16;
const HOME_PROOF_ROUNDS = 1000000;
const HOME_PROOF_BYTES = 32;
const HOME_DIGEST = 'sha256';
const HOME_MAX_PROOFS = 64;
const ROOM_ACCEPTED = 'HTTP/1.1 101';
const ROOM_IDLE_MS = 5 * 60 * 1000;
const CODE_DASHES = /-/g;

const HOME_IPV4_RANGES = [['127.0.0.0', 8], ['10.0.0.0', 8], ['172.16.0.0', 12], ['192.168.0.0', 16], ['169.254.0.0', 16]] as const;
const HOME_V6_ADDRESS = /^(::1|f[cd][0-9a-f]{2}:.*|fe[89ab][0-9a-f]:.*)$/i;
const MAPPED_V4_PREFIX = /^::ffff:/i;

export {
  CODE_DASHES, HOME_DIGEST, HOME_IPV4_RANGES, HOME_V6_ADDRESS, HOME_LABEL, HOME_MAX_PROOFS, HOME_PATH, HOME_PROOF_BYTES, HOME_PROOF_ROUNDS, HOME_SALT_BYTES, HOME_VERSION, MAPPED_V4_PREFIX,
  REQUEST_LINE, ROOM_ACCEPTED, ROOM_IDLE_MS, ROOM_PATH, ROOM_REQUEST_LINE,
};
