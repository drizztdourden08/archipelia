/* @layer testing @kind logic */
import type { PlayClientMessage } from '../../messages/play-message.type';
import type { RaceReport } from '../../messages/race.type';
import type { HostTool, RaceLink, RaceMember } from './race.type';
import { handleHostTool } from './handle-host-tool';
import { handleIdentity } from './handle-identity';
import { handleReport } from './handle-report';
import { isHostTool } from './is-host-tool';
import { sendFailure } from './send-failure';
import { signedFailure } from './signed-failure';

const signedOk = (link: RaceLink, member: RaceMember, message: RaceReport | HostTool): boolean => {
  const failure = signedFailure(member, message);
  if (failure !== null) sendFailure(link, failure, message.seq);
  return failure === null;
};

const leave = (link: RaceLink, member: RaceMember): void => {
  member.state = 'removed';
  link.transport.close(1000);
};

const routeJoined = (link: RaceLink, message: PlayClientMessage): void => {
  const { lobby, member } = link;
  if (lobby === undefined || member === undefined) {
    sendFailure(link, { code: 'bad-message', message: `${message.type} needs a hello first.` });
    return;
  }
  if (message.type === 'identity.proof') return handleIdentity(link, lobby, member, message);
  if (message.type === 'race.report') {
    if (signedOk(link, member, message)) handleReport(link, lobby, member, message);
    return;
  }
  if (isHostTool(message)) {
    if (signedOk(link, member, message)) handleHostTool(link, lobby, message);
    return;
  }
  if (message.type === 'leave') return leave(link, member);
  sendFailure(link, { code: 'bad-message', message: `The fake race server does not serve ${message.type}.` });
};

export { routeJoined };
