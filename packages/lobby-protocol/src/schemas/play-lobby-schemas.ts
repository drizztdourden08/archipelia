/* @layer protocol @kind data */
import { LOBBY_STATE_SCHEMA } from './lobby-schemas';
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const stateMembers = LOBBY_STATE_SCHEMA.properties.members;
const stateMember = stateMembers.items;

const PLAY_LOBBY_STATE_SCHEMA = {
  ...LOBBY_STATE_SCHEMA,
  $id: 'archipelia-lobby/2/lobby.state',
  $defs: PLAY_SCHEMA_DEFS,
  required: ['type', 'rev', 'phase', 'play', 'room', 'members'],
  properties: {
    ...LOBBY_STATE_SCHEMA.properties,
    play: { $ref: '#/$defs/lobbyPlay' },
    room: { $ref: '#/$defs/lobbyRoom' },
    lateJoin: { type: 'boolean' },
    builds: { $ref: '#/$defs/buildRule' },
    members: {
      ...stateMembers,
      items: {
        ...stateMember,
        required: [...stateMember.required, 'host', 'buildCode'],
        properties: {
          ...stateMember.properties,
          host: { type: 'boolean' },
          buildCode: { $ref: '#/$defs/buildCode' },
          game: { $ref: '#/$defs/gameRef' },
          identity: { $ref: '#/$defs/identityState' },
          build: { $ref: '#/$defs/buildOutcome' },
          away: { const: true },
        },
      },
    },
  },
};

const LOBBY_OPEN_REPLY_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/lobby.open.reply',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'protocol', 'lobby'],
  properties: {
    type: { const: 'lobby.open.reply' },
    re: { $ref: '#/$defs/seq' },
    protocol: { $ref: '#/$defs/protocolPicked' },
    lobby: {
      type: 'object',
      required: ['code', 'joinToken', 'hostToken'],
      properties: {
        code: { $ref: '#/$defs/lobbyCode' },
        joinToken: { $ref: '#/$defs/token' },
        hostToken: { $ref: '#/$defs/token' },
      },
    },
  },
};

const LOBBY_SETUP_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/lobby.setup',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'setup'],
  properties: {
    type: { const: 'lobby.setup' },
    setup: { $ref: '#/$defs/sharedSetup' },
  },
};

export { LOBBY_OPEN_REPLY_SCHEMA, LOBBY_SETUP_SCHEMA, PLAY_LOBBY_STATE_SCHEMA };
