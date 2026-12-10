/* @layer server @kind logic */
import type { Multiworld } from '../../multiworld/multiworld.type';
import type { EngineAction, GameAction, LobbyPlan } from './up.type';

const ENGINE_WORDS: Record<EngineAction['action'], string> = { use: 'use the active engine', switch: 'switch to', install: 'install' };

const lobbyWords = (plan: LobbyPlan, name: string): string => {
  if (plan.action === 'create') return `make lobby "${name}"`;
  if (plan.action === 'reuse') return `reuse lobby "${name}" and replace its host slots`;
  return `refuse: lobby "${name}" already exists (add --yes to reuse it)`;
};

const describePlan = (
  multiworld: Multiworld, engine: EngineAction, games: readonly GameAction[], lobby: LobbyPlan, playerFiles: number,
): [string, string][] => [
  ['engine', `would ${ENGINE_WORDS[engine.action]} Archipelago ${engine.ap}.`],
  ...games.map((game): [string, string] => ['games', game.action === 'have' ? `${game.label} is already installed.` : `would install ${game.label}.`]),
  ['lobby', `would ${lobbyWords(lobby, multiworld.name)}.`],
  ['players', `would add ${playerFiles} player file${playerFiles === 1 ? '' : 's'} as host slots.`],
];

export { describePlan };
