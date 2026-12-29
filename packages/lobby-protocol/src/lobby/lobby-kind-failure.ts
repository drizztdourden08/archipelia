/* @layer protocol @kind logic */
import type { LobbyKind } from '../protocol/play.type';
import type { Failure } from '../protocol/protocol.type';

const lobbyKindFailure = ({ play, room }: LobbyKind): Failure | null => {
  if (play === 'together' && room === 'self') {
    return { code: 'bad-message', message: 'A together lobby needs an archipelago or a game room.', field: 'lobby.room' };
  }
  if (play === 'seek' && room !== 'self') return { code: 'bad-message', message: 'A seek lobby runs on a self room.', field: 'lobby.room' };
  return null;
};

export { lobbyKindFailure };
