/* @layer core @kind logic */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { RACE_DONE_STATES } from './race.constants';

const reportAllowed = (lobby: Lobby, { racer }: LobbyMember, report: RaceReport): boolean => {
  if (!racer || RACE_DONE_STATES.includes(racer.state)) return false;
  return lobby.phase === (report.kind === 'ready' ? 'open' : 'running');
};

export { reportAllowed };
