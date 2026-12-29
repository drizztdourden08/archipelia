/* @layer testing @kind logic */
import type { PlayServerMessage } from '../../messages/play-message.type';
import type { Transport, TransportEvent } from '../../node/transport/transport.type';
import type { RaceClient } from './race.type';
import { decodeMessage } from '../../codec/decode-message';
import { PLAY_PROTOCOL_VERSION } from '../../protocol/play.constants';
import { DEFAULT_LIMITS } from '../../protocol/protocol.constants';
import { createQueue } from '../play/create-queue';
import { sendPlay } from './send-play';

const readServer = (event: TransportEvent): PlayServerMessage => {
  if (event.kind !== 'text') throw new Error(`expected a message, the connection sent ${event.kind}`);
  const decoded = decodeMessage(event.text, {
    direction: 's2c',
    maxBytes: DEFAULT_LIMITS.maxMessageBytes,
    version: PLAY_PROTOCOL_VERSION,
  });
  if (!decoded.ok) throw new Error(`the server message breaks the protocol: ${decoded.failure.message}`);
  return decoded.message as PlayServerMessage;
};

const createRaceClient = (transport: Transport, timeoutMs: number): RaceClient => {
  const inbox = createQueue<TransportEvent>(timeoutMs, 'the fake race server');
  transport.listen(inbox.push);
  const next: RaceClient['next'] = async (type) => {
    for (;;) {
      const message = readServer(await inbox.pull());
      if (message.type === type) return message as Extract<PlayServerMessage, { type: typeof type }>;
    }
  };
  return {
    send: (message) => sendPlay(transport, 'c2s', message),
    next,
    close: () => transport.close(1000),
  };
};

export { createRaceClient };
