/* @layer core @kind config */

const ACCESS_FILE = 'access.json';

const SALT_BYTES = 16;

const HASH_BYTES = 32;

const PREFIX_DIGITS = /^\d{1,3}$/;

const PREFIX_BITS: Record<number, number> = { 4: 32, 6: 128 };

export { ACCESS_FILE, HASH_BYTES, PREFIX_BITS, PREFIX_DIGITS, SALT_BYTES };
