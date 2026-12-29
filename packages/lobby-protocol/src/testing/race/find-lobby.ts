/* @layer testing @kind logic */
import type { LobbyRef } from '../../messages/hello.type';
import type { RaceLobby, RaceWorld } from './race.type';
import { normalizeLobbyCode } from '../../lobby/normalize-lobby-code';

const findLobby = (world: RaceWorld, ref: LobbyRef): RaceLobby | undefined => {
  if (ref.joinToken !== undefined) return world.lobbies.find((lobby) => lobby.joinToken === ref.joinToken);
  const code = normalizeLobbyCode(ref.code);
  return world.lobbies.find((lobby) => lobby.code === code);
};

export { findLobby };
