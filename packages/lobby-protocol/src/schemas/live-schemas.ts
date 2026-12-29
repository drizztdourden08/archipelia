/* @layer protocol @kind data */
import { SCHEMA_DRAFT } from './draft.constants';
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const pictureProperties = {
  mime: { $ref: '#/$defs/pictureMime' },
  data: { $ref: '#/$defs/pictureData' },
  width: { $ref: '#/$defs/pictureSide' },
  height: { $ref: '#/$defs/pictureSide' },
};

const PICTURE_SEND_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/picture.send',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'mime', 'data'],
  properties: { type: { const: 'picture.send' }, seq: { $ref: '#/$defs/seq' }, ...pictureProperties },
};

const PICTURE_SHOW_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/picture.show',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'from', 'at', 'mime', 'data'],
  properties: { type: { const: 'picture.show' }, from: { $ref: '#/$defs/text64' }, at: { $ref: '#/$defs/epochMs' }, ...pictureProperties },
};

const LIVE_SEND_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/live.send',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'data'],
  properties: { type: { const: 'live.send' }, seq: { $ref: '#/$defs/seq' }, data: { $ref: '#/$defs/liveData' }, place: { $ref: '#/$defs/livePlace' } },
};

const LIVE_FRAME_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-lobby/2/live.frame',
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', 'from', 'data'],
  properties: { type: { const: 'live.frame' }, from: { $ref: '#/$defs/text64' }, data: { $ref: '#/$defs/liveData' }, place: { $ref: '#/$defs/livePlace' } },
};

export { LIVE_FRAME_SCHEMA, LIVE_SEND_SCHEMA, PICTURE_SEND_SCHEMA, PICTURE_SHOW_SCHEMA };
