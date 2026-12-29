/* @layer testing @kind logic */
import type { PlayClientMessage } from '../../messages/play-message.type';
import type { Transport } from '../../node/transport/transport.type';
import type { RaceLink, RaceWorld } from './race.type';
import { decodeMessage } from '../../codec/decode-message';
import { PLAY_PROTOCOL_VERSION } from '../../protocol/play.constants';
import { DEFAULT_LIMITS } from '../../protocol/protocol.constants';
import { routeRaceMessage } from './route-race-message';
import { sendFailure } from './send-failure';

const createRaceLink = (world: RaceWorld, transport: Transport, address: string): RaceLink => {
  const link: RaceLink = { world, transport, address };
  transport.listen((event) => {
    if (event.kind !== 'text') return;
    const decoded = decodeMessage(event.text, {
      direction: 'c2s',
      maxBytes: DEFAULT_LIMITS.maxMessageBytes,
      version: PLAY_PROTOCOL_VERSION,
    });
    if (!decoded.ok) {
      sendFailure(link, decoded.failure);
      return;
    }
    routeRaceMessage(link, decoded.message as PlayClientMessage);
  });
  return link;
};

export { createRaceLink };
