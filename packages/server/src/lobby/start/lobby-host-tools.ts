/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import type { ReadyHostTool } from '../host-tools/host-tools.type';
import type { Participant } from './start.type';

const lobbyHostTools = async (ctx: LobbyContext, players: Participant[]): Promise<ReadyHostTool[]> => {
  const games = new Set(players.map(({ slot }) => slot.game));
  const registry = await ctx.deps.trust.registry();
  const tools = registry.games.filter(({ game }) => games.has(game)).flatMap(({ hostTools }) => hostTools ?? []);
  return tools.length === 0 ? [] : ctx.deps.hostTools(tools);
};

const hostOptionsOf = (ready: ReadyHostTool[]): Record<string, string> =>
  Object.fromEntries(ready.map(({ tool, exePath }) => [tool.option, exePath]));

export { hostOptionsOf, lobbyHostTools };
