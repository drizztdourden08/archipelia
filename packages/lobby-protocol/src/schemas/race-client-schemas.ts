/* @layer protocol @kind data */
import { RACE_REPORT_KINDS } from '../protocol/play.constants';
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const SIGNED_PROPERTIES = {
  seq: { $ref: '#/$defs/seq' },
  counter: { $ref: '#/$defs/counter' },
  sig: { $ref: '#/$defs/signature' },
};

const RACE_REPORT_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.report',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'kind', 'at'],
  properties: {
    type: { const: 'race.report' },
    ...SIGNED_PROPERTIES,
    kind: { enum: RACE_REPORT_KINDS },
    at: { $ref: '#/$defs/epochMs' },
  },
  oneOf: [
    {
      type: 'object',
      required: ['kind', 'ready'],
      properties: { kind: { const: 'ready' }, ready: { type: 'boolean' } },
    },
    { type: 'object', required: ['kind'], properties: { kind: { const: 'started' } } },
    {
      type: 'object',
      required: ['kind', 'progress'],
      properties: { kind: { const: 'progress' }, progress: { $ref: '#/$defs/progress' } },
    },
    {
      type: 'object',
      required: ['kind', 'paused'],
      properties: { kind: { const: 'paused' }, paused: { type: 'boolean' } },
    },
    {
      type: 'object',
      required: ['kind', 'timeMs', 'runHash'],
      properties: { kind: { const: 'finished' }, timeMs: { $ref: '#/$defs/count' }, runHash: { $ref: '#/$defs/sha256' } },
    },
    { type: 'object', required: ['kind'], properties: { kind: { const: 'forfeit' } } },
  ],
};

const RACE_BEGIN_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.begin',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'countdownMs', 'visibility'],
  properties: {
    type: { const: 'race.begin' },
    ...SIGNED_PROPERTIES,
    countdownMs: { $ref: '#/$defs/count' },
    visibility: { $ref: '#/$defs/visibility' },
  },
};

const RACE_CANCEL_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.cancel',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type'],
  properties: {
    type: { const: 'race.cancel' },
    ...SIGNED_PROPERTIES,
  },
};

const RACE_END_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.end',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type'],
  properties: {
    type: { const: 'race.end' },
    ...SIGNED_PROPERTIES,
  },
};

const RACE_LATE_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/race.late',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'allow'],
  properties: {
    type: { const: 'race.late' },
    ...SIGNED_PROPERTIES,
    allow: { type: 'boolean' },
  },
};

const MEMBER_REMOVE_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/member.remove',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'member'],
  properties: {
    type: { const: 'member.remove' },
    ...SIGNED_PROPERTIES,
    member: { $ref: '#/$defs/text64' },
    reason: { $ref: '#/$defs/text256' },
  },
};

const TIME_PING_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/time.ping',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'seq', 'sent'],
  properties: {
    type: { const: 'time.ping' },
    ...SIGNED_PROPERTIES,
    sent: { $ref: '#/$defs/epochMs' },
  },
};

export {
  MEMBER_REMOVE_SCHEMA,
  RACE_BEGIN_SCHEMA,
  RACE_CANCEL_SCHEMA,
  RACE_END_SCHEMA,
  RACE_LATE_SCHEMA,
  RACE_REPORT_SCHEMA,
  TIME_PING_SCHEMA,
};
