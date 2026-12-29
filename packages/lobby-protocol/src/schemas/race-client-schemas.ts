/* @layer protocol @kind data */
import { RACE_REPORT_KINDS } from '../protocol/play.constants';
import { playMessageSchema } from './play-message-schema';

const kindOf = (kind: string, extra: Record<string, unknown> = {}, required: string[] = []) => ({
  type: 'object',
  required: ['kind', ...required],
  properties: { kind: { const: kind }, ...extra },
});

const seqProperty = {
  seq: { $ref: '#/$defs/seq' },
  counter: { $ref: '#/$defs/counter' },
  sig: { $ref: '#/$defs/signature' },
};

const clientSchema = (type: string, extra: Record<string, unknown> = {}, required: string[] = []) =>
  playMessageSchema(type, { ...seqProperty, ...extra }, required);

const RACE_REPORT_SCHEMA = {
  ...clientSchema('race.report', { kind: { enum: RACE_REPORT_KINDS }, at: { $ref: '#/$defs/epochMs' } }, ['kind', 'at']),
  oneOf: [
    kindOf('ready', { ready: { type: 'boolean' } }, ['ready']),
    kindOf('started'),
    kindOf('progress', { progress: { $ref: '#/$defs/progress' } }, ['progress']),
    kindOf('paused', { paused: { type: 'boolean' } }, ['paused']),
    kindOf('finished', { timeMs: { $ref: '#/$defs/count' }, runHash: { $ref: '#/$defs/sha256' } }, ['timeMs', 'runHash']),
    kindOf('forfeit'),
  ],
};

const RACE_BEGIN_SCHEMA = clientSchema(
  'race.begin',
  { countdownMs: { $ref: '#/$defs/count' }, visibility: { $ref: '#/$defs/visibility' } },
  ['countdownMs', 'visibility'],
);

const RACE_CANCEL_SCHEMA = clientSchema('race.cancel');

const RACE_END_SCHEMA = clientSchema('race.end');

const RACE_LATE_SCHEMA = clientSchema('race.late', { allow: { type: 'boolean' } }, ['allow']);

const MEMBER_REMOVE_SCHEMA = clientSchema(
  'member.remove',
  { member: { $ref: '#/$defs/text64' }, reason: { $ref: '#/$defs/text256' } },
  ['member'],
);

const TIME_PING_SCHEMA = clientSchema('time.ping', { sent: { $ref: '#/$defs/epochMs' } }, ['seq', 'sent']);

export {
  MEMBER_REMOVE_SCHEMA,
  RACE_BEGIN_SCHEMA,
  RACE_CANCEL_SCHEMA,
  RACE_END_SCHEMA,
  RACE_LATE_SCHEMA,
  RACE_REPORT_SCHEMA,
  TIME_PING_SCHEMA,
};
