/* @layer protocol @kind data */
import { BUILD_DEADLINE_MS_MAX, BUILD_METHODS, BUILD_RANGES_MAX } from '../protocol/proof.constants';
import { playMessageSchema } from './play-message-schema';

const byMethod = (method: string, extra: Record<string, unknown>, required: string[]) => ({
  type: 'object',
  required: ['method', ...required],
  properties: { method: { const: method }, ...extra },
});

const IDENTITY_PROOF_SCHEMA = playMessageSchema(
  'identity.proof',
  { seq: { $ref: '#/$defs/seq' }, signature: { $ref: '#/$defs/signature' } },
  ['signature'],
);

const BUILD_CHALLENGE_SCHEMA = {
  ...playMessageSchema(
    'build.challenge',
    {
      id: { $ref: '#/$defs/text64' },
      method: { enum: BUILD_METHODS },
      nonce: { $ref: '#/$defs/token' },
      deadlineMs: { type: 'integer', minimum: 1, maximum: BUILD_DEADLINE_MS_MAX },
    },
    ['id', 'method', 'nonce', 'deadlineMs'],
  ),
  oneOf: [
    byMethod(
      'ranges',
      { ranges: { type: 'array', minItems: 1, maxItems: BUILD_RANGES_MAX, items: { $ref: '#/$defs/buildRange' } } },
      ['ranges'],
    ),
    byMethod('android-key', {}, []),
  ],
};

const BUILD_ANSWER_SCHEMA = {
  ...playMessageSchema(
    'build.answer',
    { seq: { $ref: '#/$defs/seq' }, re: { $ref: '#/$defs/text64' }, method: { enum: BUILD_METHODS } },
    ['re', 'method'],
  ),
  oneOf: [
    byMethod('ranges', { hash: { $ref: '#/$defs/sha256' } }, ['hash']),
    byMethod('android-key', { chain: { $ref: '#/$defs/certChain' } }, ['chain']),
  ],
};

export { BUILD_ANSWER_SCHEMA, BUILD_CHALLENGE_SCHEMA, IDENTITY_PROOF_SCHEMA };
