/* @layer core @kind logic */
import type { Failure, Hello, PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION, checkHello, checkPlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { kindOf } from '../state/kind-of';

const checkJoinHello = (lobby: Lobby, hello: Hello | PlayHello, version: number): Failure | null => {
  if (version < PLAY_PROTOCOL_VERSION) return checkHello(hello as Hello);
  const game = lobby.setup?.game;
  return checkPlayHello(hello as PlayHello, { ...kindOf(lobby), ...(game ? { game } : {}) });
};

export { checkJoinHello };
