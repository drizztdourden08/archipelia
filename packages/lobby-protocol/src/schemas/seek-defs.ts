/* @layer protocol @kind data */
import {
  CLAIM_STATES,
  FIND_SOURCES,
  HIDER_VERDICTS,
  LIVE_BASE64_MAX,
  LIVE_PLACE_MAX,
  PICTURE_BASE64_MAX,
  PICTURE_MIMES,
  PICTURE_SIDE_MAX,
  PLACE_COORDINATE_MAX,
  PLACE_MAX,
  ROUND_MS_MAX,
  ROUND_PHASES,
  SALT_MAX,
  SALT_MIN,
} from '../protocol/seek.constants';
import { BASE64_PATTERN, PRINTABLE_PATTERN } from './patterns.constants';

const SEEK_DEFS = {
  roundNumber: { type: 'integer', minimum: 1 },
  roundMs: { type: 'integer', minimum: 0, maximum: ROUND_MS_MAX },
  roundPhase: { enum: ROUND_PHASES },
  secretPlace: { type: 'string', minLength: 1, maxLength: PLACE_MAX, pattern: PRINTABLE_PATTERN },
  placeCoordinate: { type: 'number', minimum: -PLACE_COORDINATE_MAX, maximum: PLACE_COORDINATE_MAX },
  placeSalt: { type: 'string', minLength: SALT_MIN, maxLength: SALT_MAX, pattern: '^[A-Za-z0-9_-]+$' },
  pictureMime: { enum: PICTURE_MIMES },
  pictureData: { type: 'string', minLength: 4, maxLength: PICTURE_BASE64_MAX, pattern: BASE64_PATTERN },
  pictureSide: { type: 'integer', minimum: 1, maximum: PICTURE_SIDE_MAX },
  liveData: { type: 'string', minLength: 4, maxLength: LIVE_BASE64_MAX, pattern: BASE64_PATTERN },
  livePlace: { type: 'string', minLength: 1, maxLength: LIVE_PLACE_MAX, pattern: PRINTABLE_PATTERN },
  claimRow: {
    type: 'object',
    required: ['seeker', 'hider', 'at', 'state'],
    properties: {
      seeker: { $ref: '#/$defs/text64' },
      hider: { $ref: '#/$defs/text64' },
      at: { $ref: '#/$defs/epochMs' },
      state: { enum: CLAIM_STATES },
    },
  },
  hiderRow: {
    type: 'object',
    required: ['member', 'displayName', 'verdict'],
    properties: {
      member: { $ref: '#/$defs/text64' },
      displayName: { $ref: '#/$defs/text32' },
      verdict: { enum: HIDER_VERDICTS },
      place: { $ref: '#/$defs/secretPlace' },
    },
  },
  findRow: {
    type: 'object',
    required: ['seeker', 'hider', 'at', 'by'],
    properties: {
      seeker: { $ref: '#/$defs/text64' },
      hider: { $ref: '#/$defs/text64' },
      at: { $ref: '#/$defs/epochMs' },
      by: { enum: FIND_SOURCES },
    },
  },
  pointsRow: {
    type: 'object',
    required: ['member', 'displayName', 'round', 'total'],
    properties: {
      member: { $ref: '#/$defs/text64' },
      displayName: { $ref: '#/$defs/text32' },
      round: { $ref: '#/$defs/count' },
      total: { $ref: '#/$defs/count' },
    },
  },
};

export { SEEK_DEFS };
