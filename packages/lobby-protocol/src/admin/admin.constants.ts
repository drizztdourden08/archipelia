/* @layer protocol @kind config */
const LOOPBACK_HOST = /^(localhost|127(\.\d{1,3}){3}|::1)$/i;

const PIN_SEPARATORS = /[\s:]/g;

const BRACKETS = /^\[|\]$/g;

const AUTHORITY = /^[a-z]+:\/\/([^/?#]*)/i;

const WRITTEN_PORT = /:(\d+)$/;

const MAX_PORT = 65535;

const SCHEME = /^[a-z]+:\/\//i;

const PRIVATE_HOST = /^(10(\.\d{1,3}){3}|192\.168(\.\d{1,3}){2}|172\.(1[6-9]|2\d|3[01])(\.\d{1,3}){2}|169\.254(\.\d{1,3}){2}|[^.]+\.local|f[cd][0-9a-f]{2}:.*|fe80:.*)$/i;

const NOT_A_JOIN_ADDRESS = 'Enter the address as host:port, such as 192.168.1.20:38290.';

const NEEDS_WSS = 'Use wss:// to reach a computer outside your network, so nothing travels in clear.';

export { AUTHORITY, BRACKETS, LOOPBACK_HOST, MAX_PORT, NEEDS_WSS, NOT_A_JOIN_ADDRESS, PIN_SEPARATORS, PRIVATE_HOST, SCHEME, WRITTEN_PORT };
