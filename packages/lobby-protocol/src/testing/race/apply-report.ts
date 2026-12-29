/* @layer testing @kind logic */
import type { RaceReport } from '../../messages/race.type';
import type { RaceMember } from './race.type';

const applyReport = (member: RaceMember, report: RaceReport): void => {
  switch (report.kind) {
    case 'ready':
      member.state = report.ready ? 'ready' : 'waiting';
      return;
    case 'started':
      member.state = 'running';
      return;
    case 'progress':
      member.progress = report.progress;
      return;
    case 'paused':
      member.state = report.paused ? 'paused' : 'running';
      return;
    case 'finished':
      member.state = 'finished';
      member.timeMs = report.timeMs;
      member.runHash = report.runHash;
      return;
    case 'forfeit':
      member.state = 'forfeit';
  }
};

export { applyReport };
