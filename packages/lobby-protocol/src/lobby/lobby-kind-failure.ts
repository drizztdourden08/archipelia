/* @layer protocol @kind logic */
import type { LobbyKind } from '../protocol/play.type';
import type { Failure } from '../protocol/protocol.type';

const lobbyKindFailure = (kind: LobbyKind): Failure | null =>
  kind.play === 'together' && kind.room === 'self'
    ? { code: 'bad-message', message: 'A together lobby needs an archipelago or a game room.', field: 'lobby.room' }
    : null;

export { lobbyKindFailure };
