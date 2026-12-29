/* @layer protocol @kind data */
import {
  PROGRESS_NUMBERS_MAX,
  PROGRESS_TEXT_MAX,
  RACER_STATES,
  STANDINGS_VISIBILITY,
} from '../protocol/play.constants';
import { PRINTABLE_PATTERN } from './patterns.constants';

const rowProperties = {
  member: { $ref: '#/$defs/text64' },
  displayName: { $ref: '#/$defs/text32' },
  buildCode: { $ref: '#/$defs/buildCode' },
  state: { $ref: '#/$defs/racerState' },
  progress: { $ref: '#/$defs/progress' },
  timeMs: { $ref: '#/$defs/count' },
  reportedAt: { $ref: '#/$defs/epochMs' },
  arrivedAt: { $ref: '#/$defs/epochMs' },
};

const RACE_DEFS = {
  epochMs: { type: 'integer', minimum: 0 },
  racerState: { enum: RACER_STATES },
  visibility: { enum: STANDINGS_VISIBILITY },
  progress: {
    type: 'object',
    required: ['values'],
    properties: {
      values: { type: 'array', maxItems: PROGRESS_NUMBERS_MAX, items: { type: 'number' } },
      text: { type: 'string', maxLength: PROGRESS_TEXT_MAX, pattern: PRINTABLE_PATTERN },
    },
  },
  standingRow: { type: 'object', required: ['member', 'displayName', 'state'], properties: rowProperties },
  resultRow: {
    type: 'object',
    required: ['member', 'displayName', 'state', 'place'],
    properties: {
      ...rowProperties,
      place: { type: ['integer', 'null'], minimum: 1 },
      runHash: { $ref: '#/$defs/sha256' },
    },
  },
};

export { RACE_DEFS };
