/* @layer core @kind logic */
import type { Lobby, LobbySeek } from '@archipelia/model';
import { SEEK_DEFAULT } from './seek.constants';

const seekOf = (lobby: Lobby): LobbySeek => lobby.seek ?? SEEK_DEFAULT;

export { seekOf };
