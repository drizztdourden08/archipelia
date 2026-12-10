/* @layer core @kind config */
const MAX_UPLOAD_BYTES = 64 * 1024 * 1024;

const MAX_UPLOADS = 2;

const SHA256_PATTERN = /^[0-9a-f]{64}$/i;

export { MAX_UPLOAD_BYTES, MAX_UPLOADS, SHA256_PATTERN };
