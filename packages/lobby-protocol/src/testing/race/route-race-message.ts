/* @layer testing @kind logic */
import type { PlayClientMessage } from '../../messages/play-message.type';
import type { HostTool, RaceLink, RaceMember } from './race.type';
import type { RaceReport } from '../../messages/race.type';
import { handleHello } from './handle-hello';
import { handleHostTool } from './handle-host-tool';
import { handleIdentity } from './handle-identity';
import { handleOpen } from './handle-open';
import { handleReport } from './handle-report';
import { sendFailure } from './send-failure';
import { sendPlay } from './send-play';
import { signedFailure } from './signed-failure';

const signedOk = (link: RaceLink, member: RaceMember, message: RaceReport | HostTool): boolean => {
  const failure = signedFailure(member, message);
  if (failure !== null) sendFailure(link, failure, message.seq);
  return failure === null;
};

const routeJoined = (link: RaceLink, message: PlayClientMessage): void => {
  const { lobby, member } = link;
  if (lobby === undefined || member === undefined) {
    sendFailure(link, { code: 'bad-message', message: `${message.type} needs a hello first.` });
    return;
  }
  switch (message.type) {
    case 'identity.proof':
      return handleIdentity(link, lobby, member, message);
    case 'race.report':
      return signedOk(link, member, message) ? handleReport(link, lobby, member, message) : undefined;
    case 'race.begin':
    case 'race.cancel':
    case 'race.end':
    case 'race.late':
    case 'member.remove':
      return signedOk(link, member, message) ? handleHostTool(link, lobby, message) : undefined;
    case 'leave':
      member.state = 'removed';
      link.transport.close(1000);
      return;
    default:
      sendFailure(link, { code: 'bad-message', message: `The fake race server does not serve ${message.type}.` });
  }
};

const routeRaceMessage = (link: RaceLink, message: PlayClientMessage): void => {
  switch (message.type) {
    case 'lobby.open':
      return handleOpen(link, message);
    case 'hello':
      return handleHello(link, message);
    case 'time.ping':
      return sendPlay(link.transport, 's2c', { type: 'time.pong', re: message.seq, sent: message.sent, server: link.world.now() });
    default:
      return routeJoined(link, message);
  }
};

export { routeRaceMessage };
