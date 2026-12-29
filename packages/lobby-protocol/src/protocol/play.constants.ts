/* @layer protocol @kind config */
import { ROUNDS_CAPABILITY, SECRET_PLACE_CAPABILITY, SEEK_CAPABILITY } from './seek.constants';

const PLAY_PROTOCOL_VERSION = 2;

const LOBBY_PLAYS = ['together', 'race', 'seek'] as const;
const LOBBY_ROOMS = ['self', 'archipelago', 'game'] as const;
const SELF_ROOM_PHASES = ['open', 'countdown', 'running', 'finished', 'closed'] as const;
const PLAY_LOBBY_PHASES = ['open', 'locked', 'generating', 'hosting', 'countdown', 'running', 'finished', 'closed', 'failed'] as const;
const PLAY_UPLOAD_KINDS = ['world', 'yaml', 'setup'] as const;

const RACE_CAPABILITY = 'race.v1';
const GAME_CAPABILITY_PREFIX = 'game.';
const PLAY_CAPABILITIES = { together: [], race: [RACE_CAPABILITY], seek: [ROUNDS_CAPABILITY, SECRET_PLACE_CAPABILITY, SEEK_CAPABILITY] } as const;

const BUILD_CODE_MAX = 64;
const PROGRESS_NUMBERS_MAX = 8;
const PROGRESS_TEXT_MAX = 64;
const REPORT_MIN_INTERVAL_MS = 1000;

const SETUP_FACTS_MAX = 32;
const SETUP_FACT_NAME_MAX = 64;
const SETUP_FACT_VALUE_MAX = 256;
const SETUP_OPTIONS_MAX = 300;
const SETUP_OPTION_TEXT_MAX = 256;
const SETUP_DATA_MAX_BYTES = 262144;
const SETUP_SEED_MAX = 20;

const RACE_REPORT_KINDS = ['ready', 'started', 'progress', 'paused', 'finished', 'forfeit'] as const;
const RACER_STATES = ['waiting', 'ready', 'running', 'paused', 'finished', 'forfeit', 'removed'] as const;
const STANDINGS_VISIBILITY = ['all', 'finished', 'end'] as const;
const RACE_FORMS = ['own-copy', 'shared'] as const;
const OPTION_KINDS = ['toggle', 'choice', 'range', 'text', 'set', 'dict'] as const;
const REPORT_FIELD_KINDS = ['count', 'percent', 'time', 'text'] as const;

const PLAY_CLIENT_MESSAGE_TYPES = [
  'lobby.open',
  'race.report',
  'race.begin',
  'race.cancel',
  'race.end',
  'race.late',
  'member.remove',
  'time.ping',
  'identity.proof',
  'build.answer',
  'round.begin',
  'round.end',
  'place.commit',
  'place.reveal',
  'seek.found',
  'seek.answer',
  'picture.send',
  'live.send',
  'place.seal',
  'event.append',
  'table.keeper',
  'relay.send',
] as const;

const PLAY_SERVER_MESSAGE_TYPES = [
  'lobby.open.reply',
  'lobby.setup',
  'race.start',
  'race.standings',
  'race.results',
  'time.pong',
  'build.challenge',
  'round.state',
  'round.results',
  'picture.show',
  'live.frame',
  'place.found',
  'event.entry',
  'event.table',
  'table.state',
  'relay.message',
] as const;

export {
  BUILD_CODE_MAX,
  GAME_CAPABILITY_PREFIX,
  LOBBY_PLAYS,
  LOBBY_ROOMS,
  OPTION_KINDS,
  PLAY_CAPABILITIES,
  PLAY_CLIENT_MESSAGE_TYPES,
  PLAY_LOBBY_PHASES,
  PLAY_PROTOCOL_VERSION,
  PLAY_SERVER_MESSAGE_TYPES,
  PLAY_UPLOAD_KINDS,
  PROGRESS_NUMBERS_MAX,
  PROGRESS_TEXT_MAX,
  RACE_CAPABILITY,
  RACE_FORMS,
  RACE_REPORT_KINDS,
  RACER_STATES,
  REPORT_FIELD_KINDS,
  REPORT_MIN_INTERVAL_MS,
  SELF_ROOM_PHASES,
  SETUP_DATA_MAX_BYTES,
  SETUP_FACT_NAME_MAX,
  SETUP_FACT_VALUE_MAX,
  SETUP_FACTS_MAX,
  SETUP_OPTION_TEXT_MAX,
  SETUP_OPTIONS_MAX,
  SETUP_SEED_MAX,
  STANDINGS_VISIBILITY,
};
