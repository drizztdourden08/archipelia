/* @layer core @kind logic */
import type { PlayRequest } from '../protocol/protocol.type';
import { SEEK_REQUEST_TYPES } from './seek.constants';
import type { SeekRequest } from './seek.type';

const isSeekRequest = (message: PlayRequest): message is SeekRequest => SEEK_REQUEST_TYPES.includes(message.type);

export { isSeekRequest };
