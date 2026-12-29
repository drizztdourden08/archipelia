/* @layer protocol @kind data */
import {
  BUILD_FILE_MAX,
  BUILD_OUTCOMES,
  BUILD_RANGE_BYTES_MAX,
  BUILD_RULES,
  CERT_BASE64_MAX,
  CERT_CHAIN_MAX,
  IDENTITY_ALGORITHMS,
  IDENTITY_STATES,
} from '../protocol/proof.constants';
import { BASE64_PATTERN, PRINTABLE_PATTERN, SIGNATURE_PATTERN } from './patterns.constants';

const PROOF_DEFS = {
  signature: { type: 'string', pattern: SIGNATURE_PATTERN },
  counter: { type: 'integer', minimum: 1 },
  identityKey: {
    type: 'object',
    required: ['alg', 'publicKey'],
    properties: { alg: { enum: IDENTITY_ALGORITHMS }, publicKey: { $ref: '#/$defs/token' } },
  },
  identityChallenge: { type: 'object', required: ['nonce'], properties: { nonce: { $ref: '#/$defs/token' } } },
  identityState: { enum: IDENTITY_STATES },
  buildOutcome: { enum: BUILD_OUTCOMES },
  buildRule: { enum: BUILD_RULES },
  buildRange: {
    type: 'object',
    required: ['file', 'offset', 'length'],
    properties: {
      file: { type: 'string', minLength: 1, maxLength: BUILD_FILE_MAX, pattern: PRINTABLE_PATTERN },
      offset: { $ref: '#/$defs/count' },
      length: { type: 'integer', minimum: 1, maximum: BUILD_RANGE_BYTES_MAX },
    },
  },
  certChain: {
    type: 'array',
    minItems: 1,
    maxItems: CERT_CHAIN_MAX,
    items: { type: 'string', minLength: 1, maxLength: CERT_BASE64_MAX, pattern: BASE64_PATTERN },
  },
};

export { PROOF_DEFS };
