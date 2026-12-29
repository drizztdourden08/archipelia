/* @layer testing @kind logic */
import type { PlayMessage } from '../../messages/play-message.type';
import type { Transport } from '../../node/transport/transport.type';
import type { Direction } from '../../protocol/protocol.type';
import { validateMessage } from '../../codec/validate-message';
import { PLAY_PROTOCOL_VERSION } from '../../protocol/play.constants';

const sendPlay = (transport: Transport, direction: Direction, message: PlayMessage): void => {
  const problem = validateMessage(direction, message, PLAY_PROTOCOL_VERSION)[0];
  if (problem !== undefined) throw new Error(`the ${message.type} message breaks the schema: ${problem.message}`);
  transport.send(JSON.stringify(message));
};

export { sendPlay };
