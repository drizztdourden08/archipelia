/* @layer protocol @kind data */
import { EVENT_PAGE_ENTRIES_MAX } from '../protocol/table.constants';
import { SCHEMA_DRAFT } from './draft.constants';
import { EVENT_ROW_PROPERTIES } from './event-row-properties';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const head = { $schema: SCHEMA_DRAFT, $defs: PLAY_SCHEMA_DEFS, type: 'object' };

const EVENT_APPEND_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/event.append',
  required: ['type', 'kind', 'body'],
  properties: { type: { const: 'event.append' }, seq: { $ref: '#/$defs/seq' }, kind: { $ref: '#/$defs/eventKind' }, body: { $ref: '#/$defs/eventBody' } },
};

const TABLE_KEEPER_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/table.keeper',
  required: ['type', 'kinds'],
  properties: { type: { const: 'table.keeper' }, seq: { $ref: '#/$defs/seq' }, keeper: { $ref: '#/$defs/text64' }, kinds: { $ref: '#/$defs/keeperKinds' } },
};

const EVENT_ENTRY_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/event.entry',
  required: ['type', 'number', 'from', 'at', 'kind', 'body'],
  properties: { type: { const: 'event.entry' }, ...EVENT_ROW_PROPERTIES },
};

const EVENT_TABLE_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/event.table',
  required: ['type', 'entries', 'done'],
  properties: {
    type: { const: 'event.table' },
    entries: { type: 'array', maxItems: EVENT_PAGE_ENTRIES_MAX, items: { $ref: '#/$defs/eventRow' } },
    done: { type: 'boolean' },
  },
};

const TABLE_STATE_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/table.state',
  required: ['type', 'kinds', 'count'],
  properties: { type: { const: 'table.state' }, keeper: { $ref: '#/$defs/text64' }, kinds: { $ref: '#/$defs/keeperKinds' }, count: { $ref: '#/$defs/count' } },
};

const RELAY_SEND_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/relay.send',
  required: ['type', 'data'],
  properties: { type: { const: 'relay.send' }, seq: { $ref: '#/$defs/seq' }, to: { $ref: '#/$defs/text64' }, data: { $ref: '#/$defs/relayData' } },
};

const RELAY_MESSAGE_SCHEMA = {
  ...head,
  $id: 'archipelia-lobby/2/relay.message',
  required: ['type', 'from', 'data'],
  properties: { type: { const: 'relay.message' }, from: { $ref: '#/$defs/text64' }, to: { $ref: '#/$defs/text64' }, data: { $ref: '#/$defs/relayData' } },
};

export { EVENT_APPEND_SCHEMA, EVENT_ENTRY_SCHEMA, EVENT_TABLE_SCHEMA, RELAY_MESSAGE_SCHEMA, RELAY_SEND_SCHEMA, TABLE_KEEPER_SCHEMA, TABLE_STATE_SCHEMA };
