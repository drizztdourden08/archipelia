/* @layer electron-main @kind config */
const PROBE_TIMEOUT_MS = 8000;

const BAD_CODE = 'The lobby code has 8 letters and digits, such as K7QM-4XT2.';

const NO_ANSWER = 'The server did not answer in time.';

const CLOSED_BEFORE_ANSWER = 'The server closed the connection without an answer.';

const PROBE_UNREACHABLE = 'Could not reach the server.';

const CERTIFICATE_CHANGED = "The server's certificate changed. Its fingerprint no longer matches the one you trusted.";

const UNTRUSTED_CERTIFICATE = 'This server uses a certificate your computer does not know.';

const BAD_FINGERPRINT = 'The fingerprint is 64 hexadecimal digits, with or without colons.';

const KNOWN_LOBBIES_DIR = 'known-lobbies';

const UNSAFE_NAME = /[^a-z0-9.-]/gi;

export { BAD_CODE, BAD_FINGERPRINT, CERTIFICATE_CHANGED, CLOSED_BEFORE_ANSWER, KNOWN_LOBBIES_DIR, NO_ANSWER, PROBE_TIMEOUT_MS, PROBE_UNREACHABLE, UNSAFE_NAME, UNTRUSTED_CERTIFICATE };
