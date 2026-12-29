/* @layer testing @kind config */
import type { HostTool } from './race.type';

const RACE_SERVER_INFO = { name: 'Archipelia', version: 'fake' };
const RACE_GAME = { id: 'relic-of-the-past', version: '0.22.0' };
const RACE_LOOPBACK = '127.0.0.1';
const RACE_CODE_HEAD = 'RACE';
const RACE_PROTOCOL = { name: 'archipelia-lobby', version: 2 };
const RACE_DONE_STATES: readonly string[] = ['finished', 'forfeit', 'removed'];

const HOST_TOOL_TYPES: readonly HostTool['type'][] = ['race.begin', 'race.cancel', 'race.end', 'race.late', 'member.remove'];

export { HOST_TOOL_TYPES, RACE_CODE_HEAD, RACE_DONE_STATES, RACE_GAME, RACE_LOOPBACK, RACE_PROTOCOL, RACE_SERVER_INFO };
