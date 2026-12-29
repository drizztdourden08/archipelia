/* @layer protocol @kind data */
import { HELLO_SCHEMA, UPLOAD_BEGIN_SCHEMA } from './client-schemas';
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const PLAY_HELLO_SCHEMA = {
  ...HELLO_SCHEMA,
  $id: 'archipelia-lobby/2/hello',
  $defs: PLAY_SCHEMA_DEFS,
  required: ['type', 'protocol', 'lobby', 'client', 'player', 'buildCode', 'capabilities'],
  properties: {
    ...HELLO_SCHEMA.properties,
    host: { $ref: '#/$defs/token' },
    game: { $ref: '#/$defs/gameRef' },
    buildCode: { $ref: '#/$defs/buildCode' },
    identity: { $ref: '#/$defs/identityKey' },
  },
};

const LOBBY_OPEN_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/lobby.open',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'protocol', 'lobby', 'setup', 'access'],
  properties: {
    type: { const: 'lobby.open' },
    seq: { $ref: '#/$defs/seq' },
    protocol: { $ref: '#/$defs/protocolOffer' },
    lobby: {
      type: 'object',
      required: ['name', 'play', 'room'],
      properties: {
        name: { $ref: '#/$defs/text256' },
        listed: { type: 'boolean' },
        play: { $ref: '#/$defs/lobbyPlay' },
        room: { $ref: '#/$defs/lobbyRoom' },
        builds: { $ref: '#/$defs/buildRule' },
      },
      oneOf: [{ $ref: '#/$defs/lobbyKind' }],
    },
    setup: { $ref: '#/$defs/lobbySetup' },
    access: { type: 'object', properties: { password: { $ref: '#/$defs/text256' } } },
  },
};

const PLAY_UPLOAD_BEGIN_SCHEMA = {
  ...UPLOAD_BEGIN_SCHEMA,
  $id: 'archipelia-lobby/2/upload.begin',
  $defs: PLAY_SCHEMA_DEFS,
};

export { LOBBY_OPEN_SCHEMA, PLAY_HELLO_SCHEMA, PLAY_UPLOAD_BEGIN_SCHEMA };
