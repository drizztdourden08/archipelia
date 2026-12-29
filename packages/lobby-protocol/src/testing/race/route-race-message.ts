/* @layer testing @kind logic */
import type { PlayClientMessage } from '../../messages/play-message.type';
import type { RaceLink } from './race.type';
import { handleHello } from './handle-hello';
import { handleOpen } from './handle-open';
import { routeJoined } from './route-joined';
import { sendPlay } from './send-play';

const routeRaceMessage = (link: RaceLink, message: PlayClientMessage): void => {
  if (message.type === 'lobby.open') return handleOpen(link, message);
  if (message.type === 'hello') return handleHello(link, message);
  if (message.type === 'time.ping') {
    return sendPlay(link.transport, 's2c', { type: 'time.pong', re: message.seq, sent: message.sent, server: link.world.now() });
  }
  routeJoined(link, message);
};

export { routeRaceMessage };
