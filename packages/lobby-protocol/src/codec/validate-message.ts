/* @layer protocol @kind logic */
import type { Direction } from '../protocol/protocol.type';
import type { SchemaProblem } from '../validate/validate.type';
import { PROTOCOL_VERSION } from '../protocol/protocol.constants';
import { isRecord } from '../validate/is-record';
import { validateSchema } from '../validate/validate-schema';
import { schemaFor } from './message-types';
import { protocolVersionOf } from './protocol-version-of';

const validateMessage = (direction: Direction, message: unknown, version: number = PROTOCOL_VERSION): SchemaProblem[] => {
  if (!isRecord(message) || typeof message.type !== 'string') {
    return [{ path: 'type', message: 'the message has no type' }];
  }
  const schema = schemaFor(direction, message.type, protocolVersionOf(message, version));
  if (schema === null) return [{ path: 'type', message: `the type ${message.type} is not known` }];
  return validateSchema(schema, message);
};

export { validateMessage };
