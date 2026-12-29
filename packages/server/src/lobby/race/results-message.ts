/* @layer core @kind logic */
import type { RaceResults, ResultRow } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { raceOf } from './race-of';
import { standingRowOf } from './standing-row-of';

const finished = (member: LobbyMember): boolean => member.admission === 'approved' && member.racer?.state === 'finished';

const byTime = (left: LobbyMember, right: LobbyMember): number => (left.racer?.timeMs ?? 0) - (right.racer?.timeMs ?? 0);

const resultRows = ({ members }: Lobby): ResultRow[] => {
  const racers = members.filter((member) => member.racer);
  const placed = racers.filter(finished).sort(byTime).map((member, index) => {
    const runHash = member.racer?.runHash;
    return { ...standingRowOf(member), place: index + 1, ...(runHash ? { runHash } : {}) };
  });
  const others = racers.filter((member) => !finished(member)).map((member) => ({ ...standingRowOf(member), place: null }));
  return [...placed, ...others];
};

const resultsMessage = (lobby: Lobby): RaceResults => {
  const { startAt, endedAt = 0 } = raceOf(lobby);
  return { type: 'race.results', startedAt: startAt ?? endedAt, endedAt, rows: resultRows(lobby) };
};

export { resultsMessage };
