/* @layer protocol @kind data */
import {
  LOBBY_ROOMS,
  PROGRESS_NUMBERS_MAX,
  RACE_FORMS,
  REPORT_FIELD_KINDS,
  SETUP_DATA_MAX_BYTES,
  SETUP_FACT_NAME_MAX,
  SETUP_OPTIONS_MAX,
} from '../protocol/play.constants';
import { BUILD_PLATFORMS } from '../protocol/proof.constants';
import { WORLD_NUMBER_LIMIT } from '../protocol/world.constants';
import { MODULE_PATTERN, PRINTABLE_PATTERN } from './patterns.constants';
import { WORLD_OPTION_DEFS } from './world-option-defs';

const label = { $ref: '#/$defs/worldLabel' };

const description = { $ref: '#/$defs/worldDescription' };

const WORLD_DEFS = {
  ...WORLD_OPTION_DEFS,
  reportField: {
    type: 'object',
    required: ['index', 'label', 'kind'],
    properties: {
      index: { type: 'integer', minimum: 0, maximum: PROGRESS_NUMBERS_MAX - 1 },
      label,
      kind: { enum: REPORT_FIELD_KINDS },
      max: { type: 'number', minimum: 0, maximum: WORLD_NUMBER_LIMIT },
    },
  },
  raceFinish: { type: 'object', required: ['label'], properties: { label, description } },
  playOffer: {
    type: 'object',
    required: ['play', 'rooms', 'reports'],
    properties: {
      play: { $ref: '#/$defs/lobbyPlay' },
      rooms: { type: 'array', minItems: 1, maxItems: LOBBY_ROOMS.length, items: { $ref: '#/$defs/lobbyRoom' } },
      options: { type: 'array', maxItems: SETUP_OPTIONS_MAX, items: { $ref: '#/$defs/optionDefinition' } },
      reports: { type: 'array', maxItems: PROGRESS_NUMBERS_MAX, items: { $ref: '#/$defs/reportField' } },
      forms: { type: 'array', minItems: 1, maxItems: RACE_FORMS.length, items: { $ref: '#/$defs/raceForm' } },
      finish: { $ref: '#/$defs/raceFinish' },
    },
  },
  factDeclaration: {
    type: 'object',
    required: ['name', 'label'],
    properties: { name: { type: 'string', minLength: 1, maxLength: SETUP_FACT_NAME_MAX, pattern: PRINTABLE_PATTERN }, label, description },
  },
  archipelagoPart: {
    type: 'object',
    required: ['game'],
    properties: { game: { $ref: '#/$defs/text256' } },
  },
  apworldRef: {
    type: 'object',
    required: ['folder', 'version'],
    properties: { folder: { type: 'string', pattern: MODULE_PATTERN }, version: { $ref: '#/$defs/text64' } },
  },
  worldData: {
    type: 'object',
    required: ['label', 'maxBytes'],
    properties: { label, maxBytes: { type: 'integer', minimum: 1, maximum: SETUP_DATA_MAX_BYTES } },
  },
  buildListRef: {
    type: 'object',
    required: ['url', 'platforms'],
    properties: {
      url: { $ref: '#/$defs/httpsUrl' },
      platforms: { type: 'array', minItems: 1, maxItems: BUILD_PLATFORMS.length, items: { enum: BUILD_PLATFORMS } },
      androidSigners: { type: 'array', maxItems: 8, items: { $ref: '#/$defs/text256' } },
    },
  },
};

export { WORLD_DEFS };
