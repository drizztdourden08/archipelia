/* @layer protocol @kind data */
import {
  BUILD_CODE_MAX,
  LOBBY_PLAYS,
  LOBBY_ROOMS,
  RACE_FORMS,
  SETUP_DATA_MAX_BYTES,
  SETUP_FACT_NAME_MAX,
  SETUP_FACT_VALUE_MAX,
  SETUP_FACTS_MAX,
  SETUP_OPTION_TEXT_MAX,
  SETUP_OPTIONS_MAX,
  SETUP_SEED_MAX,
} from '../protocol/play.constants';
import { GAME_ID_PATTERN, PRINTABLE_PATTERN } from './patterns.constants';

const factName = { type: 'string', minLength: 1, maxLength: SETUP_FACT_NAME_MAX, pattern: PRINTABLE_PATTERN };

const sealedProperties = {
  sha256: { $ref: '#/$defs/sha256' },
  size: { type: 'integer', minimum: 1, maximum: SETUP_DATA_MAX_BYTES },
};

const setupProperties = {
  game: { $ref: '#/$defs/gameRef' },
  play: { $ref: '#/$defs/lobbyPlay' },
  options: { type: 'array', maxItems: SETUP_OPTIONS_MAX, items: { $ref: '#/$defs/setupOption' } },
  facts: { type: 'array', maxItems: SETUP_FACTS_MAX, items: { $ref: '#/$defs/setupFact' } },
  form: { $ref: '#/$defs/raceForm' },
  seed: { type: 'string', maxLength: SETUP_SEED_MAX },
};

const SETUP_DEFS = {
  gameId: { type: 'string', pattern: GAME_ID_PATTERN },
  gameRef: {
    type: 'object',
    required: ['id', 'version'],
    properties: { id: { $ref: '#/$defs/gameId' }, version: { $ref: '#/$defs/text64' } },
  },
  buildCode: { type: 'string', minLength: 1, maxLength: BUILD_CODE_MAX, pattern: PRINTABLE_PATTERN },
  lobbyPlay: { enum: LOBBY_PLAYS },
  lobbyRoom: { enum: LOBBY_ROOMS },
  raceForm: { enum: RACE_FORMS },
  lobbyKind: {
    oneOf: [
      { type: 'object', properties: { play: { const: 'together' }, room: { enum: ['archipelago', 'game'] } } },
      { type: 'object', properties: { play: { const: 'race' }, room: { $ref: '#/$defs/lobbyRoom' } } },
      { type: 'object', properties: { play: { const: 'seek' }, room: { const: 'self' } } },
    ],
  },
  setupFact: {
    type: 'object',
    required: ['name', 'value'],
    properties: {
      name: factName,
      value: { type: 'string', minLength: 1, maxLength: SETUP_FACT_VALUE_MAX, pattern: PRINTABLE_PATTERN },
    },
  },
  setupOption: {
    type: 'object',
    required: ['name', 'value'],
    properties: {
      name: factName,
      value: {
        type: ['boolean', 'number', 'string', 'array', 'object'],
        maxLength: SETUP_OPTION_TEXT_MAX,
        maxItems: SETUP_OPTIONS_MAX,
        items: { type: 'string', maxLength: SETUP_OPTION_TEXT_MAX },
      },
    },
  },
  sealedData: { type: 'object', required: ['sha256', 'size'], properties: sealedProperties },
  setupData: {
    type: 'object',
    required: ['sha256', 'size', 'fileId'],
    properties: { ...sealedProperties, fileId: { $ref: '#/$defs/text64' } },
  },
  lobbySetup: {
    type: 'object',
    required: ['game', 'play', 'options', 'facts'],
    properties: { ...setupProperties, data: { $ref: '#/$defs/sealedData' } },
  },
  sharedSetup: {
    type: 'object',
    required: ['game', 'play', 'options', 'facts'],
    properties: { ...setupProperties, data: { $ref: '#/$defs/setupData' } },
  },
};

export { SETUP_DEFS };
