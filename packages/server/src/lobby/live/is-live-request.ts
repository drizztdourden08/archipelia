/* @layer core @kind logic */
import type { PlayRequest } from '../protocol/protocol.type';
import { LIVE_REQUEST_TYPES } from './live.constants';
import type { LiveRequest } from './live.type';

const isLiveRequest = (message: PlayRequest): message is LiveRequest => LIVE_REQUEST_TYPES.includes(message.type);

export { isLiveRequest };
