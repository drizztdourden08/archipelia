/* @layer core @kind logic */
import type { ClientMessage, PlayClientMessage, TimePing } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayRequest } from '../protocol/protocol.type';
import { PLAY_MESSAGE_TYPES } from './link.constants';

const isPlayMessage = (message: ClientMessage | PlayClientMessage): message is PlayRequest | TimePing =>
  PLAY_MESSAGE_TYPES.includes(message.type);

export { isPlayMessage };
