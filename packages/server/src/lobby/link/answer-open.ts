/* @layer core @kind logic */
import type { LobbyOpen } from '@drizztdourden08/archipelia-lobby-protocol';
import { rateLimitedFailure } from '@drizztdourden08/archipelia-lobby-protocol';
import { GUESSED_ACCESS } from './link.constants';
import type { Conversation } from './link.type';

const answerOpen = async ({ options, wire }: Conversation, request: LobbyOpen) => {
  const retry = options.limiter.blocked(options.address) ?? options.limiter.askInfo(options.address);
  if (retry !== null) return wire.fail(rateLimitedFailure(retry), request.seq);
  const result = await options.protocol.open(request, options.address);
  if (result.ok) {
    wire.send(result.value);
    wire.infoAnswered();
    return undefined;
  }
  if (GUESSED_ACCESS.includes(result.failure.code)) options.limiter.miss(options.address);
  if (result.failure.code === 'password-needed') wire.infoAnswered();
  return wire.fail(result.failure, request.seq);
};

export { answerOpen };
