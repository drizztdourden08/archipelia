/* @layer core @kind config */

const HOSTING = /Hosting game at \S+:(\d+)(?: \((Password: ))?/;

const LISTENING = /server listening on \S+:(\d+)/;

const LISTEN_TIMEOUT_MS = 5 * 60 * 1000;

const CLEAR_PASSWORD = '/option password null';

const PASSWORD_CLEARED = /Set option password to /;

const CLEAR_TIMEOUT_MS = 5000;

const STILL_LOCKED = 'Warning: this room has no password set, but the server kept an old one from its save. Stop the room and resume it.';

export { CLEAR_PASSWORD, CLEAR_TIMEOUT_MS, HOSTING, LISTEN_TIMEOUT_MS, LISTENING, PASSWORD_CLEARED, STILL_LOCKED };
