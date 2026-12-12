/* @layer core @kind logic */
import type { ReadyHostTool } from '../host-tools/host-tools.type';
import type { HostToolSource } from '../lobby-service.type';
import type { Participant } from './start.type';

const lobbyHostTools = async (deps: HostToolSource, players: Participant[]): Promise<ReadyHostTool[]> => {
  const games = new Set(players.map(({ slot }) => slot.game));
  const registry = await deps.trust.registry();
  const tools = registry.games.filter(({ game }) => games.has(game)).flatMap(({ hostTools }) => hostTools ?? []);
  return tools.length === 0 ? [] : deps.hostTools(tools);
};

export { lobbyHostTools };
