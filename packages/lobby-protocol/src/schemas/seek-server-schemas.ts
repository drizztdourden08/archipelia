/* @layer protocol @kind data */
import { ROUND_CLAIMS_MAX, ROUND_HIDERS_MAX, ROUND_ROWS_MAX } from '../protocol/seek.constants';
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const ROUND_STATE_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/round.state',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'phase', 'hiders', 'seekers', 'startedAt', 'hideEndsAt', 'committed', 'claims'],
  properties: {
    type: { const: 'round.state' },
    round: { $ref: '#/$defs/roundNumber' },
    phase: { $ref: '#/$defs/roundPhase' },
    hiders: { type: 'array', maxItems: ROUND_HIDERS_MAX, items: { $ref: '#/$defs/text64' } },
    seekers: { type: 'array', maxItems: ROUND_ROWS_MAX, items: { $ref: '#/$defs/text64' } },
    startedAt: { $ref: '#/$defs/epochMs' },
    hideEndsAt: { $ref: '#/$defs/epochMs' },
    seekEndsAt: { $ref: '#/$defs/epochMs' },
    committed: { type: 'array', maxItems: ROUND_HIDERS_MAX, items: { $ref: '#/$defs/text64' } },
    claims: { type: 'array', maxItems: ROUND_CLAIMS_MAX, items: { $ref: '#/$defs/claimRow' } },
  },
};

const ROUND_RESULTS_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/round.results',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'startedAt', 'endedAt', 'hiders', 'finds', 'points'],
  properties: {
    type: { const: 'round.results' },
    round: { $ref: '#/$defs/roundNumber' },
    startedAt: { $ref: '#/$defs/epochMs' },
    endedAt: { $ref: '#/$defs/epochMs' },
    hiders: { type: 'array', maxItems: ROUND_HIDERS_MAX, items: { $ref: '#/$defs/hiderRow' } },
    finds: { type: 'array', maxItems: ROUND_CLAIMS_MAX, items: { $ref: '#/$defs/findRow' } },
    points: { type: 'array', maxItems: ROUND_ROWS_MAX, items: { $ref: '#/$defs/pointsRow' } },
  },
};

const PLACE_FOUND_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/place.found',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'hider', 'place'],
  properties: { type: { const: 'place.found' }, round: { $ref: '#/$defs/roundNumber' }, hider: { $ref: '#/$defs/text64' }, place: { $ref: '#/$defs/secretPlace' } },
};

export { PLACE_FOUND_SCHEMA, ROUND_RESULTS_SCHEMA, ROUND_STATE_SCHEMA };
