/* @layer core @kind logic */
import type { TimePing } from '@drizztdourden08/archipelia-lobby-protocol';
import type { MemberRef } from '../lobby-service.type';
import type { PlayRequest } from '../protocol/protocol.type';
import { GONE } from './link.constants';
import type { Conversation } from './link.type';

const answerPlay = async ({ options, wire }: Conversation, ref: MemberRef, message: PlayRequest | TimePing) => {
  if (!(await options.protocol.active(ref))) return wire.fail(GONE, message.seq);
  if (message.type === 'time.ping') {
    return wire.send({ type: 'time.pong', re: message.seq, sent: message.sent, server: options.protocol.clock() });
  }
  const failure = await options.protocol.play(ref, message);
  if (failure) wire.fail(failure, message.seq);
  return undefined;
};

export { answerPlay };
