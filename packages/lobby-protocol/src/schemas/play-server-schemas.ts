/* @layer protocol @kind data */
import { LOBBY_BROWSE_REPLY_SCHEMA } from './browse-schemas';
import { ERROR_SCHEMA, LOBBY_INFO_REPLY_SCHEMA, WELCOME_SCHEMA } from './handshake-schemas';
import { LOBBY_PROGRESS_SCHEMA } from './lobby-schemas';
import { PLAY_FACT_PROPERTIES } from './play-facts';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const infoLobby = LOBBY_INFO_REPLY_SCHEMA.properties.lobby;
const browseRow = LOBBY_BROWSE_REPLY_SCHEMA.properties.lobbies.items;
const welcomeLobby = WELCOME_SCHEMA.properties.lobby;
const welcomeMember = WELCOME_SCHEMA.properties.member;

const PLAY_LOBBY_INFO_REPLY_SCHEMA = {
  ...LOBBY_INFO_REPLY_SCHEMA,
  $id: 'archipelia-lobby/2/lobby.info.reply',
  $defs: PLAY_SCHEMA_DEFS,
  properties: {
    ...LOBBY_INFO_REPLY_SCHEMA.properties,
    lobby: {
      ...infoLobby,
      required: ['name', 'phase', 'joinable', 'admission', 'allowUnlisted', 'worlds', 'requires', 'play', 'room'],
      properties: { ...infoLobby.properties, ...PLAY_FACT_PROPERTIES },
    },
  },
};

const PLAY_LOBBY_BROWSE_REPLY_SCHEMA = {
  ...LOBBY_BROWSE_REPLY_SCHEMA,
  $id: 'archipelia-lobby/2/lobby.browse.reply',
  $defs: PLAY_SCHEMA_DEFS,
  properties: {
    ...LOBBY_BROWSE_REPLY_SCHEMA.properties,
    lobbies: {
      ...LOBBY_BROWSE_REPLY_SCHEMA.properties.lobbies,
      items: {
        ...browseRow,
        required: ['name', 'joinToken', 'admission', 'allowUnlisted', 'joinable', 'seats', 'play', 'room'],
        properties: { ...browseRow.properties, ...PLAY_FACT_PROPERTIES },
      },
    },
  },
};

const PLAY_WELCOME_SCHEMA = {
  ...WELCOME_SCHEMA,
  $id: 'archipelia-lobby/2/welcome',
  $defs: PLAY_SCHEMA_DEFS,
  properties: {
    ...WELCOME_SCHEMA.properties,
    lobby: {
      ...welcomeLobby,
      required: ['id', 'name', 'admission', 'allowUnlisted', 'phase', 'play', 'room'],
      properties: { ...welcomeLobby.properties, play: PLAY_FACT_PROPERTIES.play, room: PLAY_FACT_PROPERTIES.room },
    },
    identity: { $ref: '#/$defs/identityChallenge' },
    member: {
      ...welcomeMember,
      required: [...welcomeMember.required, 'host'],
      properties: { ...welcomeMember.properties, host: { type: 'boolean' } },
    },
  },
};

const PLAY_ERROR_SCHEMA = { ...ERROR_SCHEMA, $id: 'archipelia-lobby/2/error', $defs: PLAY_SCHEMA_DEFS };

const PLAY_LOBBY_PROGRESS_SCHEMA = {
  ...LOBBY_PROGRESS_SCHEMA,
  $id: 'archipelia-lobby/2/lobby.progress',
  $defs: PLAY_SCHEMA_DEFS,
};

export {
  PLAY_ERROR_SCHEMA,
  PLAY_LOBBY_BROWSE_REPLY_SCHEMA,
  PLAY_LOBBY_INFO_REPLY_SCHEMA,
  PLAY_LOBBY_PROGRESS_SCHEMA,
  PLAY_WELCOME_SCHEMA,
};
