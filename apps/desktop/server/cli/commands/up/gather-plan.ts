/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Multiworld } from '../../multiworld/multiworld.type';
import type { EngineOverview } from '../engine.type';
import { planEngine } from './plan-engine';
import { planGames } from './plan-games';
import { planLobby } from './plan-lobby';
import type { InstalledRow, UpPlan } from './up.type';

const gatherPlan = async (client: AdminClient, multiworld: Multiworld, yes: boolean): Promise<UpPlan> => {
  const overview = (await client.call('engine.list')) as EngineOverview;
  const installed = (await client.call('game.list')) as InstalledRow[];
  const lobbies = (await client.call('lobby.list')) as AdminLobby[];
  return {
    engine: planEngine(overview, multiworld.engine),
    games: planGames(multiworld.games, installed),
    lobby: planLobby(lobbies, multiworld.name, yes),
  };
};

export { gatherPlan };
