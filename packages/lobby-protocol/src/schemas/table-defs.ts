/* @layer protocol @kind data */
import { EVENT_KIND_MAX, KEEPER_KINDS_MAX, RELAY_BASE64_MAX } from '../protocol/table.constants';
import { EVENT_ROW_PROPERTIES } from './event-row-properties';
import { BASE64_PATTERN, PRINTABLE_PATTERN } from './patterns.constants';

const TABLE_DEFS = {
  eventKind: { type: 'string', minLength: 1, maxLength: EVENT_KIND_MAX, pattern: PRINTABLE_PATTERN },
  eventBody: {},
  keeperKinds: { type: 'array', maxItems: KEEPER_KINDS_MAX, items: { $ref: '#/$defs/eventKind' } },
  relayData: { type: 'string', minLength: 4, maxLength: RELAY_BASE64_MAX, pattern: BASE64_PATTERN },
  eventRow: { type: 'object', required: ['number', 'from', 'at', 'kind', 'body'], properties: EVENT_ROW_PROPERTIES },
};

export { TABLE_DEFS };
