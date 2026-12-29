/* @layer core @kind logic */
import type { RaceStandings } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { raceOf } from './race-of';
import { standingRowOf } from './standing-row-of';

const standingsMessages = (lobby: Lobby): RaceStandings[] => {
  const { visibility } = raceOf(lobby);
  if (visibility === 'end') return [];
  const rows = lobby.members.filter((member) => member.racer).map(standingRowOf);
  return [{ type: 'race.standings', visibility, rows: rows.filter((row) => visibility === 'all' || row.state === 'finished') }];
};

export { standingsMessages };
