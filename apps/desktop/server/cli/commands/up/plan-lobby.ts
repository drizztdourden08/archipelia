/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { LobbyPlan } from './up.type';

const planLobby = (lobbies: readonly AdminLobby[], name: string, yes: boolean): LobbyPlan => {
  const existing = lobbies.find((lobby) => lobby.name.toLowerCase() === name.toLowerCase());
  if (!existing) return { action: 'create' };
  return { action: yes ? 'reuse' : 'refuse', existing };
};

export { planLobby };
