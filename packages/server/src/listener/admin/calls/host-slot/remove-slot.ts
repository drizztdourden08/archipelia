/* @layer core @kind logic */
import type { LobbyService } from '../../../../lobby/lobby-service-api.type';
import { currentHost } from './current-host';
import { editableLobby } from './editable-lobby';
import { hostSlotsNow } from './host-slots-now';

const removeSlot = async (service: LobbyService, lobbyId: string, name: string) => {
  const lobby = await editableLobby(service, lobbyId);
  const host = currentHost(lobby);
  if (!host?.slots.some((slot) => slot.name === name)) throw new Error(`the host has no slot named ${name}`);
  const slots = (await hostSlotsNow(service, lobby)).filter((slot) => slot.name !== name);
  return service.addHost(lobbyId, { displayName: host.displayName, slots });
};

export { removeSlot };
