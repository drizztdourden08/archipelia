/* @layer protocol @kind data */
import { BUILD_DEADLINE_MS_MAX, BUILD_METHODS, BUILD_RANGES_MAX } from '../protocol/proof.constants';
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const IDENTITY_PROOF_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/identity.proof',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'signature'],
  properties: {
    type: { const: 'identity.proof' },
    seq: { $ref: '#/$defs/seq' },
    signature: { $ref: '#/$defs/signature' },
  },
};

const BUILD_CHALLENGE_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/build.challenge',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'id', 'method', 'nonce', 'deadlineMs'],
  properties: {
    type: { const: 'build.challenge' },
    id: { $ref: '#/$defs/text64' },
    method: { enum: BUILD_METHODS },
    nonce: { $ref: '#/$defs/token' },
    deadlineMs: { type: 'integer', minimum: 1, maximum: BUILD_DEADLINE_MS_MAX },
  },
  oneOf: [
    {
      type: 'object',
      required: ['method', 'ranges'],
      properties: {
        method: { const: 'ranges' },
        ranges: { type: 'array', minItems: 1, maxItems: BUILD_RANGES_MAX, items: { $ref: '#/$defs/buildRange' } },
      },
    },
    { type: 'object', required: ['method'], properties: { method: { const: 'android-key' } } },
  ],
};

const BUILD_ANSWER_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/build.answer',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 're', 'method'],
  properties: {
    type: { const: 'build.answer' },
    seq: { $ref: '#/$defs/seq' },
    re: { $ref: '#/$defs/text64' },
    method: { enum: BUILD_METHODS },
  },
  oneOf: [
    { type: 'object', required: ['method', 'hash'], properties: { method: { const: 'ranges' }, hash: { $ref: '#/$defs/sha256' } } },
    {
      type: 'object',
      required: ['method', 'chain'],
      properties: { method: { const: 'android-key' }, chain: { $ref: '#/$defs/certChain' } },
    },
  ],
};

export { BUILD_ANSWER_SCHEMA, BUILD_CHALLENGE_SCHEMA, IDENTITY_PROOF_SCHEMA };
