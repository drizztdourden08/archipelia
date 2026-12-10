/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';

const addressOf = (lobby: AdminLobby | null): string | null => (lobby?.room ? `${lobby.room.host}:${lobby.room.port}` : null);

export { addressOf };
