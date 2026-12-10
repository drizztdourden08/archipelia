/* @layer protocol @kind config */
const LOOPBACK_HOST = /^(localhost|127(\.\d{1,3}){3}|::1)$/i;

const PIN_SEPARATORS = /[\s:]/g;

const BRACKETS = /^\[|\]$/g;

const AUTHORITY = /^[a-z]+:\/\/([^/?#]*)/i;

const WRITTEN_PORT = /:(\d+)$/;

const MAX_PORT = 65535;

export { AUTHORITY, BRACKETS, LOOPBACK_HOST, MAX_PORT, PIN_SEPARATORS, WRITTEN_PORT };
