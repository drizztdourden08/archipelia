/* @layer protocol @kind config */
import type { ClientInfo } from '../../messages/hello.type';

const REPLY_TIMEOUT_MS = 20000;

const UPLOAD_TIMEOUT_MS = 120000;

const MAX_FILE_BYTES = 64 * 1024 * 1024;

const MAX_JOIN_FILE_BYTES = 256 * 1024 * 1024;

const ROOM_FILE_NAME = /\.(ap[a-z0-9]*|zip|archipelago|txt|json)$/i;

const KEEP_ALIVE_TIMING = { pingMs: 30000, idleMs: 90000 };

const IDLE_CLOSE_CODE = 4000;

const CLIENT_ID ='archipelia';

const CLIENT_OS: Record<string, ClientInfo['platform']['os']> = { win32: 'windows', darwin: 'macos', linux: 'linux', android: 'android' };

const CLIENT_ARCH: Record<string, ClientInfo['platform']['arch']> = { x64: 'x64', arm64: 'arm64' };

const CLIENT_HOMEPAGE = 'https://github.com/drizztdourden08/archipelia';

const CERTIFICATE_CHANGED = "The server's certificate changed. Its fingerprint no longer matches the one you trusted.";

const UNTRUSTED_CERTIFICATE = 'This server uses a certificate your computer does not know.';

const JOIN_TEXT = {
  notJoinable: 'This session does not take new players now. Ask the host to open it again.',
  listedOnly: 'This session takes listed clients only, and Archipelia joins as an unlisted client. Ask the host to turn on Allow unlisted clients.',
  noReply: 'The server did not answer in time.',
  unreadable: 'The server sent a reply this client cannot read: ',
  closed: 'The connection to the session closed. Reconnect to come back with your place.',
  badFile: 'A file from the host did not arrive whole. Reconnect to fetch it again.',
  badKind: 'Archipelia keeps only Archipelago patch and output files (.ap*, .zip, .archipelago, .txt, .json), so it did not save this one.',
  tooLarge: 'This file is larger than Archipelia takes from a host (64 MiB a file, 256 MiB for a session), so it did not save it.',
  sizeMismatch: 'This file did not have the size the host announced, so Archipelia did not save it.',
  uploadFailed: 'The server did not take a file. Reconnect to send it again.',
  refused: 'The host refused you.',
  failed: 'The session failed: ',
} as const;

const RESUME_LOST = ['resume-invalid', 'refused'];

export {
  CERTIFICATE_CHANGED, CLIENT_ARCH, CLIENT_HOMEPAGE, CLIENT_ID, CLIENT_OS, IDLE_CLOSE_CODE, JOIN_TEXT, KEEP_ALIVE_TIMING, MAX_FILE_BYTES, MAX_JOIN_FILE_BYTES, REPLY_TIMEOUT_MS, RESUME_LOST, ROOM_FILE_NAME, UNTRUSTED_CERTIFICATE, UPLOAD_TIMEOUT_MS,
};
