/* @layer protocol @kind logic */
import type { Direction } from '../protocol/protocol.type';
import { PLAY_PROTOCOL_VERSION } from '../protocol/play.constants';
import { PROTOCOL_VERSION } from '../protocol/protocol.constants';
import { CLIENT_SCHEMAS, SERVER_SCHEMAS } from '../schemas/message-schemas';
import { PLAY_CLIENT_SCHEMAS, PLAY_SERVER_SCHEMAS } from '../schemas/play-message-schemas';
import type { Schema } from '../validate/validate.type';

const tableOf = (direction: Direction, version: number): Record<string, Schema> => {
  if (version >= PLAY_PROTOCOL_VERSION) return direction === 'c2s' ? PLAY_CLIENT_SCHEMAS : PLAY_SERVER_SCHEMAS;
  return direction === 'c2s' ? CLIENT_SCHEMAS : SERVER_SCHEMAS;
};

const schemaFor = (direction: Direction, type: string, version: number = PROTOCOL_VERSION): Schema | null => {
  const table = tableOf(direction, version);
  return Object.hasOwn(table, type) ? (table[type] ?? null) : null;
};

export { schemaFor };
