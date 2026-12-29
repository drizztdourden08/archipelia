/* @layer testing @kind logic */
import type { RaceLobby } from './race.type';
import { broadcast } from './broadcast';
import { lobbyStateOf } from './lobby-state-of';

const broadcastState = (lobby: RaceLobby): void => {
  lobby.rev += 1;
  broadcast(lobby, lobbyStateOf(lobby));
};

export { broadcastState };
