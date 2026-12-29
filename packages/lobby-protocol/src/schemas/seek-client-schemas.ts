/* @layer protocol @kind data */
import { ROUND_HIDERS_MAX } from '../protocol/seek.constants';
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';
import { SIGNED_PROPERTIES } from './signed-properties';

const ROUND_BEGIN_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/round.begin',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'hideMs'],
  properties: {
    type: { const: 'round.begin' },
    ...SIGNED_PROPERTIES,
    hiders: { type: 'array', minItems: 1, maxItems: ROUND_HIDERS_MAX, items: { $ref: '#/$defs/text64' } },
    hideMs: { $ref: '#/$defs/roundMs' },
    seekMs: { $ref: '#/$defs/roundMs' },
  },
};

const ROUND_END_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/round.end',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type'],
  properties: {
    type: { const: 'round.end' },
    ...SIGNED_PROPERTIES,
  },
};

const PLACE_COMMIT_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/place.commit',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'commitment'],
  properties: {
    type: { const: 'place.commit' },
    ...SIGNED_PROPERTIES,
    round: { $ref: '#/$defs/roundNumber' },
    commitment: { $ref: '#/$defs/sha256' },
  },
};

const PLACE_REVEAL_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/place.reveal',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'place', 'salt'],
  properties: {
    type: { const: 'place.reveal' },
    ...SIGNED_PROPERTIES,
    round: { $ref: '#/$defs/roundNumber' },
    place: { $ref: '#/$defs/secretPlace' },
    salt: { $ref: '#/$defs/placeSalt' },
  },
};

const PLACE_SEAL_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/place.seal',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'place'],
  properties: {
    type: { const: 'place.seal' },
    ...SIGNED_PROPERTIES,
    round: { $ref: '#/$defs/roundNumber' },
    place: { $ref: '#/$defs/secretPlace' },
    x: { $ref: '#/$defs/placeCoordinate' },
    y: { $ref: '#/$defs/placeCoordinate' },
    done: { type: 'boolean' },
  },
};

const SEEK_FOUND_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/seek.found',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'hider'],
  properties: {
    type: { const: 'seek.found' },
    ...SIGNED_PROPERTIES,
    round: { $ref: '#/$defs/roundNumber' },
    hider: { $ref: '#/$defs/text64' },
    place: { $ref: '#/$defs/secretPlace' },
    x: { $ref: '#/$defs/placeCoordinate' },
    y: { $ref: '#/$defs/placeCoordinate' },
  },
};

const SEEK_ANSWER_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/seek.answer',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'round', 'seeker', 'found'],
  properties: {
    type: { const: 'seek.answer' },
    ...SIGNED_PROPERTIES,
    round: { $ref: '#/$defs/roundNumber' },
    seeker: { $ref: '#/$defs/text64' },
    found: { type: 'boolean' },
  },
};

export { PLACE_COMMIT_SCHEMA, PLACE_REVEAL_SCHEMA, PLACE_SEAL_SCHEMA, ROUND_BEGIN_SCHEMA, ROUND_END_SCHEMA, SEEK_ANSWER_SCHEMA, SEEK_FOUND_SCHEMA };
