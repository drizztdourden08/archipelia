/* @layer core @kind logic */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyMember, LobbyRacer } from '@archipelia/model';

const changeOf = (report: RaceReport): Partial<LobbyRacer> => {
  switch (report.kind) {
    case 'ready':
      return { state: report.ready ? 'ready' : 'waiting' };
    case 'started':
      return { state: 'running' };
    case 'progress':
      return { progress: report.progress };
    case 'paused':
      return { state: report.paused ? 'paused' : 'running' };
    case 'finished':
      return { state: 'finished', timeMs: report.timeMs, runHash: report.runHash };
    case 'forfeit':
      return { state: 'forfeit' };
  }
};

const applyReport = (member: LobbyMember, report: RaceReport, now: number): void => {
  if (!member.racer) return;
  Object.assign(member.racer, changeOf(report), { reportedAt: report.at, arrivedAt: now });
  if (report.kind === 'ready') member.ready = report.ready;
};

export { applyReport };
