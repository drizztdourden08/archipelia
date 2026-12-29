/* @layer protocol @kind logic */
import { PLAY_SCHEMA_DEFS } from './play-schema-defs';

const DRAFT = 'https://json-schema.org/draft/2020-12/schema';

const playMessageSchema = (type: string, properties: Record<string, unknown> = {}, required: string[] = []) => ({
  $schema: DRAFT,
  $id: `archipelia-lobby/2/${type}`,
  $defs: PLAY_SCHEMA_DEFS,
  type: 'object',
  required: ['type', ...required],
  properties: { type: { const: type }, ...properties },
});

export { playMessageSchema };
