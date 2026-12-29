/* @layer core @kind logic */
import type { Lobby, LobbyKindChoice } from '@archipelia/model';
import { kindOf } from './kind-of';

const playFactsOf = (lobby: Lobby): LobbyKindChoice & { game?: string; gameVersion?: string } => {
  const game = lobby.setup?.game;
  return { ...kindOf(lobby), ...(game ? { game: game.id, gameVersion: game.version } : {}) };
};

export { playFactsOf };
