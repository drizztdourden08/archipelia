/* @layer core @kind logic */
import type { Lobby, LobbyRace } from '@archipelia/model';
import { RACE_DEFAULT } from './race.constants';

const raceOf = (lobby: Lobby): LobbyRace => lobby.race ?? RACE_DEFAULT;

export { raceOf };
