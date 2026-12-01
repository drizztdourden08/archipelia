/* @layer core @kind config */

const READY_MARKER = 'ready.json';

const UNPACKED_DIR = 'files';

const TAR_BLOCK = 512;

const UNPACKED_MAX_BYTES = 1024 * 1024 * 1024;

const DOWNLOAD_TIMEOUT_MS = 120_000;

export { DOWNLOAD_TIMEOUT_MS, READY_MARKER,TAR_BLOCK, UNPACKED_DIR, UNPACKED_MAX_BYTES };
