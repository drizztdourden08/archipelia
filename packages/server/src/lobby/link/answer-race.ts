/* @layer core @kind logic */
import type { TimePing } from '@drizztdourden08/archipelia-lobby-protocol';
import type { MemberRef } from '../lobby-service.type';
import type { RaceRequest } from '../race/race.type';
import { GONE } from './link.constants';
import type { Conversation } from './link.type';

const answerRace = async ({ options, wire }: Conversation, ref: MemberRef, message: RaceRequest | TimePing) => {
  if (!(await options.protocol.active(ref))) return wire.fail(GONE, message.seq);
  if (message.type === 'time.ping') {
    return wire.send({ type: 'time.pong', re: message.seq, sent: message.sent, server: options.protocol.clock() });
  }
  const failure = await options.protocol.race(ref, message);
  if (failure) wire.fail(failure, message.seq);
  return undefined;
};

export { answerRace };
