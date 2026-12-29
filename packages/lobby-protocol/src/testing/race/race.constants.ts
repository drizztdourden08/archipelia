/* @layer testing @kind config */

const RACE_SERVER_INFO = { name: 'Archipelia', version: 'fake' };
const RACE_LOOPBACK = '127.0.0.1';
const RACE_CODE_HEAD = 'RACE';
const RACE_PROTOCOL = { name: 'archipelia-lobby', version: 2 };
const RACE_DONE_STATES: readonly string[] = ['finished', 'forfeit', 'removed'];

export { RACE_CODE_HEAD, RACE_DONE_STATES, RACE_LOOPBACK, RACE_PROTOCOL, RACE_SERVER_INFO };
