/* @layer testing @kind logic */
import type { ResultRow } from '../../messages/race.type';
import type { RaceLobby, RaceMember } from './race.type';
import { broadcast } from './broadcast';
import { broadcastState } from './broadcast-state';
import { standingRowOf } from './standing-row-of';

const byTime = (left: RaceMember, right: RaceMember): number => (left.timeMs ?? 0) - (right.timeMs ?? 0);

const resultRows = (lobby: RaceLobby): ResultRow[] => {
  const finished = lobby.members.filter((member) => member.state === 'finished').sort(byTime);
  const others = lobby.members.filter((member) => member.state !== 'finished');
  return [
    ...finished.map((member, index) => ({ ...standingRowOf(member), place: index + 1, ...(member.runHash ? { runHash: member.runHash } : {}) })),
    ...others.map((member) => ({ ...standingRowOf(member), place: null })),
  ];
};

const finishRace = (lobby: RaceLobby, endedAt: number): void => {
  clearTimeout(lobby.timer);
  lobby.phase = 'finished';
  broadcastState(lobby);
  broadcast(lobby, { type: 'race.results', startedAt: lobby.startAt ?? endedAt, endedAt, rows: resultRows(lobby) });
};

export { finishRace };
