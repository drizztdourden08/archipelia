/* @layer core @kind logic */
import type { Lobby, LobbyKindChoice } from '@archipelia/model';

const kindOf = (lobby: Lobby): LobbyKindChoice => lobby.kind ?? { play: 'together', room: 'archipelago' };

export { kindOf };
