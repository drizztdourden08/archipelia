/* @layer core @kind logic */
import type { InstalledGame } from '@archipelia/model';
import type { LobbyService } from '../../../../lobby/lobby-service-api.type';
import type { HostSlotInput } from '../../../../lobby/lobby-service.type';
import { currentHost } from './current-host';
import { editableLobby } from './editable-lobby';
import { hostSlotsNow } from './host-slots-now';
import { HOST_NAME } from './host-slot.constants';
import type { AddSlotsRequest } from './host-slot.type';

const versionOf = (installed: InstalledGame[], game: string): string => {
  const found = installed.find((record) => record.game === game);
  if (!found) throw new Error(`the game ${game} is not installed on this server`);
  return found.version;
};

const addSlots = async (service: LobbyService, installed: InstalledGame[], request: AddSlotsRequest) => {
  const { lobbyId, displayName, added } = request;
  const lobby = await editableLobby(service, lobbyId);
  const live = lobby.members.filter((member) => member.admission === 'pending' || member.admission === 'approved');
  const taken = new Set(live.flatMap((member) => member.slots.map((slot) => slot.name)));
  const clash = added.find((slot) => taken.has(slot.name));
  if (clash) throw new Error(`another player already uses the slot name ${clash.name}`);
  const fresh: HostSlotInput[] = added.map((slot) => ({ ...slot, worldVersion: versionOf(installed, slot.game) }));
  const slots = [...(await hostSlotsNow(service, lobby)), ...fresh];
  return service.addHost(lobbyId, { displayName: displayName ?? currentHost(lobby)?.displayName ?? HOST_NAME, slots });
};

export { addSlots };
