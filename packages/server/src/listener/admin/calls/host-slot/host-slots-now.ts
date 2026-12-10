/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyService } from '../../../../lobby/lobby-service-api.type';
import type { HostSlotInput } from '../../../../lobby/lobby-service.type';
import { currentHost } from './current-host';

const hostSlotsNow = async (service: LobbyService, lobby: Lobby): Promise<HostSlotInput[]> => {
  const host = currentHost(lobby);
  if (!host) return [];
  const { slots } = await service.yaml(lobby.id, host.id);
  return host.slots.map((slot) => {
    const yaml = slots.find((entry) => entry.name === slot.name)?.yaml;
    if (yaml === null || yaml === undefined) throw new Error(`the stored YAML of slot ${slot.name} is missing`);
    const { worldVersion } = slot;
    if (worldVersion === undefined) throw new Error(`the game version of slot ${slot.name} is missing`);
    return { name: slot.name, game: slot.game, yaml, worldVersion, ...(slot.origin ? { origin: slot.origin } : {}) };
  });
};

export { hostSlotsNow };
