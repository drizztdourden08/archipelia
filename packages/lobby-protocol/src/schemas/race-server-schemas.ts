/* @layer protocol @kind data */
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const RACE_START_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.start',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'at', 'countdownMs', 'visibility'],
  properties: {
    type: { const: 'race.start' },
    at: { $ref: '#/$defs/epochMs' },
    countdownMs: { $ref: '#/$defs/count' },
    visibility: { $ref: '#/$defs/visibility' },
  },
};

const RACE_STANDINGS_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.standings',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'visibility', 'rows'],
  properties: {
    type: { const: 'race.standings' },
    visibility: { $ref: '#/$defs/visibility' },
    rows: { type: 'array', maxItems: 256, items: { $ref: '#/$defs/standingRow' } },
  },
};

const RACE_RESULTS_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.results',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'startedAt', 'endedAt', 'rows'],
  properties: {
    type: { const: 'race.results' },
    startedAt: { $ref: '#/$defs/epochMs' },
    endedAt: { $ref: '#/$defs/epochMs' },
    rows: { type: 'array', maxItems: 256, items: { $ref: '#/$defs/resultRow' } },
  },
};

const TIME_PONG_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/time.pong',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 're', 'sent', 'server'],
  properties: {
    type: { const: 'time.pong' },
    re: { $ref: '#/$defs/seq' },
    sent: { $ref: '#/$defs/epochMs' },
    server: { $ref: '#/$defs/epochMs' },
  },
};

export { RACE_RESULTS_SCHEMA, RACE_STANDINGS_SCHEMA, RACE_START_SCHEMA, TIME_PONG_SCHEMA };
