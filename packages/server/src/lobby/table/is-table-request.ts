/* @layer core @kind logic */
import type { PlayRequest } from '../protocol/protocol.type';
import { TABLE_REQUEST_TYPES } from './table.constants';
import type { TableRequest } from './table.type';

const isTableRequest = (message: PlayRequest): message is TableRequest => TABLE_REQUEST_TYPES.includes(message.type);

export { isTableRequest };
