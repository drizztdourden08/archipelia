/* @layer core @kind config */
const CERT_RENEW_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const SERIAL_BYTES = 16;
const KEY_CURVE = 'P-256';
const SIGNING = { name: 'ECDSA', hash: 'SHA-256' } as const;

export { CERT_RENEW_DAYS, DAY_MS, KEY_CURVE, SERIAL_BYTES, SIGNING };
