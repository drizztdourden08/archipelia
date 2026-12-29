/* @layer testing @kind logic */
import type { Failure } from '../../protocol/protocol.type';
import type { RaceLink } from './race.type';
import { closeCodeOf } from '../../codec/close-code-of';
import { createError } from '../../codec/create-error';
import { sendPlay } from './send-play';

const sendFailure = (link: RaceLink, failure: Failure, re?: number): void => {
  const error = createError(failure, { re, welcomed: link.member !== undefined });
  sendPlay(link.transport, 's2c', error);
  const close = closeCodeOf(error);
  if (close !== null) link.transport.close(close);
};

export { sendFailure };
