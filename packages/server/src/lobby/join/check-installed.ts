/* @layer core @kind logic */
import type { Failure, SlotEntry, WorldEntry } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyServiceDeps } from '../lobby-service.type';
import { fixedWorlds } from '../state/fixed-worlds';
import { gameNotInstalled } from './join.constants';

type Wanted = { slots: readonly SlotEntry[]; worlds: readonly WorldEntry[] };

const checkInstalled = async ({ installedGames }: LobbyServiceDeps, lobby: Lobby, wanted: Wanted, memberId?: string): Promise<Failure | null> => {
  if (!installedGames) return null;
  const games = await installedGames();
  if (!games) return null;
  const known = new Set(games.map((game) => game.toLowerCase()));
  const fixed = fixedWorlds(lobby, memberId);
  const supplied = new Set([...wanted.worlds.map((world) => world.game), ...fixed.keys()].map((game) => game.toLowerCase()));
  const missing = wanted.slots.find((slot) => !known.has(slot.game.toLowerCase()) && !supplied.has(slot.game.toLowerCase()));
  return missing ? gameNotInstalled(missing.game) : null;
};

export { checkInstalled };
