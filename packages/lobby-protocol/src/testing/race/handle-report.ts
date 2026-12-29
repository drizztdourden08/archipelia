/* @layer testing @kind logic */
import type { RaceReport } from '../../messages/race.type';
import type { RaceLink, RaceLobby, RaceMember } from './race.type';
import { applyReport } from './apply-report';
import { broadcastState } from './broadcast-state';
import { finishRace } from './finish-race';
import { RACE_DONE_STATES } from './race.constants';
import { sendFailure } from './send-failure';
import { sendStandings } from './send-standings';

const allowed = (lobby: RaceLobby, report: RaceReport): boolean =>
  report.kind === 'ready' ? lobby.phase === 'open' : lobby.phase === 'running';

const allDone = (lobby: RaceLobby): boolean => lobby.members.every((member) => RACE_DONE_STATES.includes(member.state));

const handleReport = (link: RaceLink, lobby: RaceLobby, member: RaceMember, report: RaceReport): void => {
  if (!allowed(lobby, report)) {
    sendFailure(link, { code: 'race-phase', message: `A ${report.kind} report does not fit the ${lobby.phase} phase.` }, report.seq);
    return;
  }
  applyReport(member, report);
  member.reportedAt = report.at;
  member.arrivedAt = link.world.now();
  if (report.kind === 'ready') {
    broadcastState(lobby);
    return;
  }
  sendStandings(lobby);
  if (allDone(lobby)) finishRace(lobby, link.world.now());
};

export { handleReport };
