/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { EDITABLE_PHASES } from '../../../../lobby/host/host.constants';
import type { LobbyService } from '../../../../lobby/lobby-service-api.type';

const editableLobby = async (service: LobbyService, lobbyId: string): Promise<Lobby> => {
  const lobby = await service.get(lobbyId);
  if (!lobby) throw new Error(`no lobby has the id ${lobbyId}`);
  if (!EDITABLE_PHASES.includes(lobby.phase)) throw new Error(`the lobby is ${lobby.phase}, so its players can no longer change`);
  return lobby;
};

export { editableLobby };
