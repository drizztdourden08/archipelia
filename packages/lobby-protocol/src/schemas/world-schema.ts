/* @layer protocol @kind data */
import { PLAY_PROTOCOL_VERSION, SETUP_FACTS_MAX } from '../protocol/play.constants';
import { WORLD_CAPABILITIES_MAX, WORLD_FORMAT, WORLD_PLAYS_MAX } from '../protocol/world.constants';
import { SCHEMA_DRAFT } from './draft.constants';
import { SCHEMA_DEFS } from './schema-defs';
import { SETUP_DEFS } from './setup-defs';
import { WORLD_DEFS } from './world-defs';

const ARCHIPELIA_WORLD_SCHEMA = {
  $schema: SCHEMA_DRAFT,
  $id: 'archipelia-world/1',
  $defs: { ...SCHEMA_DEFS, ...SETUP_DEFS, ...WORLD_DEFS },
  type: 'object',
  required: ['format', 'game', 'protocol', 'plays', 'facts'],
  properties: {
    format: { const: WORLD_FORMAT },
    game: {
      type: 'object',
      required: ['id', 'name', 'version'],
      properties: { id: { $ref: '#/$defs/gameId' }, name: { $ref: '#/$defs/text64' }, version: { $ref: '#/$defs/text64' } },
    },
    protocol: {
      type: 'object',
      required: ['versions', 'capabilities'],
      properties: {
        versions: { type: 'array', minItems: 1, maxItems: PLAY_PROTOCOL_VERSION, items: { type: 'integer', minimum: 1, maximum: PLAY_PROTOCOL_VERSION } },
        capabilities: { type: 'array', maxItems: WORLD_CAPABILITIES_MAX, items: { $ref: '#/$defs/text64' } },
      },
    },
    plays: { type: 'array', minItems: 1, maxItems: WORLD_PLAYS_MAX, items: { $ref: '#/$defs/playOffer' } },
    facts: { type: 'array', maxItems: SETUP_FACTS_MAX, items: { $ref: '#/$defs/factDeclaration' } },
    archipelago: { $ref: '#/$defs/archipelagoPart' },
    apworld: { $ref: '#/$defs/apworldRef' },
    data: { $ref: '#/$defs/worldData' },
    builds: { $ref: '#/$defs/buildListRef' },
  },
};

export { ARCHIPELIA_WORLD_SCHEMA };
