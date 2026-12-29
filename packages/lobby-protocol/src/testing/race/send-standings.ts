/* @layer testing @kind logic */
import type { RaceLobby } from './race.type';
import { broadcast } from './broadcast';
import { standingRowOf } from './standing-row-of';

const sendStandings = (lobby: RaceLobby): void => {
  if (lobby.visibility === 'end') return;
  const shown = lobby.members.filter((member) => lobby.visibility === 'all' || member.state === 'finished');
  broadcast(lobby, { type: 'race.standings', visibility: lobby.visibility, rows: shown.map(standingRowOf) });
};

export { sendStandings };
