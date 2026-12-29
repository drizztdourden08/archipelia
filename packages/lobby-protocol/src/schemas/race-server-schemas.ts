/* @layer protocol @kind data */
import { playMessageSchema } from './play-message-schema';

const RACE_START_SCHEMA = playMessageSchema(
  'race.start',
  {
    at: { $ref: '#/$defs/epochMs' },
    countdownMs: { $ref: '#/$defs/count' },
    visibility: { $ref: '#/$defs/visibility' },
  },
  ['at', 'countdownMs', 'visibility'],
);

const RACE_STANDINGS_SCHEMA = playMessageSchema(
  'race.standings',
  {
    visibility: { $ref: '#/$defs/visibility' },
    rows: { type: 'array', maxItems: 256, items: { $ref: '#/$defs/standingRow' } },
  },
  ['visibility', 'rows'],
);

const RACE_RESULTS_SCHEMA = playMessageSchema(
  'race.results',
  {
    startedAt: { $ref: '#/$defs/epochMs' },
    endedAt: { $ref: '#/$defs/epochMs' },
    rows: { type: 'array', maxItems: 256, items: { $ref: '#/$defs/resultRow' } },
  },
  ['startedAt', 'endedAt', 'rows'],
);

const TIME_PONG_SCHEMA = playMessageSchema(
  'time.pong',
  { re: { $ref: '#/$defs/seq' }, sent: { $ref: '#/$defs/epochMs' }, server: { $ref: '#/$defs/epochMs' } },
  ['re', 'sent', 'server'],
);

export { RACE_RESULTS_SCHEMA, RACE_STANDINGS_SCHEMA, RACE_START_SCHEMA, TIME_PONG_SCHEMA };
