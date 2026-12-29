/* @layer core @kind logic */
import type { ClientMessage, Failure, LobbyOpen, PlayClientMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { TransportEvent } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { closeCodeOf, createError, decodeMessage, DEFAULT_LIMITS, encodeMessage, PRE_WELCOME_MAX_MESSAGE_BYTES, PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyLink } from '../lobby-service.type';
import { answerFirst } from './answer-first';
import { answerJoined } from './answer-joined';
import { answerOpen } from './answer-open';
import { faultOf } from './fault-of';
import { helloClock } from './hello-clock';
import { keepAlive } from './keep-alive';
import { BINARY, HELLO_FIRST, JOINED, NO_HELLO } from './link.constants';
import type { ConnectionOptions, ConnectionState, Conversation, Wire } from './link.type';
import { seqOf } from './seq-of';

const createLobbyConnection = (options: ConnectionOptions) => {
  const { transport, protocol } = options;
  const state: ConnectionState = { welcomed: false, closed: false, version: PROTOCOL_VERSION };
  let tail: Promise<unknown> = Promise.resolve();
  const link: LobbyLink = {
    send: (message) => {
      if (message.type === 'welcome') {
        options.limit.bytes = DEFAULT_LIMITS.maxMessageBytes;
        state.version = message.protocol.version;
      }
      transport.send(encodeMessage(message));
    },
    close: (code) => {
      state.closed = true;
      transport.close(code);
    },
    drain: () => tail,
    ...(options.reachedHost ? { reachedHost: options.reachedHost } : {}),
  };
  const fail = (failure: Failure, re?: number, welcomed = state.welcomed) => {
    const error = createError(failure, { welcomed, ...(re === undefined ? {} : { re }) });
    link.send(error);
    const code = closeCodeOf(error);
    if (code !== null) link.close(code);
  };
  const clock = helloClock(() => fail(NO_HELLO));
  const wire: Wire = { link, send: link.send, fail, helloArrived: clock.stop, infoAnswered: clock.again, drained: options.drained ?? (() => Promise.resolve()) };
  const conversation: Conversation = { options, state, wire };
  const stopPings = keepAlive(options.keepAlive, link);

  const answer = (text: string) => {
    const decoded = decodeMessage(text, { direction: 'c2s', maxBytes: state.welcomed ? DEFAULT_LIMITS.maxMessageBytes : PRE_WELCOME_MAX_MESSAGE_BYTES, version: state.version });
    if (!decoded.ok) return fail(decoded.failure, seqOf(text));
    const message = decoded.message as ClientMessage | PlayClientMessage;
    if (message.type === 'lobby.open') return state.welcomed ? fail(JOINED, message.seq) : answerOpen(conversation, message);
    if (state.welcomed) return state.ref ? answerJoined(conversation, state.ref, message) : undefined;
    if (message.type === 'lobby.info' || message.type === 'lobby.browse' || message.type === 'hello') return answerFirst(conversation, message);
    return fail(HELLO_FIRST, seqOf(text));
  };

  const onEvent = async (event: TransportEvent) => {
    if (state.closed && event.kind !== 'close') return undefined;
    if (event.kind === 'binary') return fail(BINARY, undefined, false);
    if (event.kind === 'text') return answer(event.text);
    state.closed = true;
    clock.stop();
    stopPings();
    if (state.ref) protocol.detach(state.ref, link);
    return undefined;
  };

  transport.listen((event) => {
    tail = tail.then(() => onEvent(event)).catch((error: unknown) => fail(faultOf(error, options.log), event.kind === 'text' ? seqOf(event.text) : undefined));
  });
  return link;
};

export { createLobbyConnection };
