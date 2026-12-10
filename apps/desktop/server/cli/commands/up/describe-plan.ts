/* @layer server @kind logic */
import type { Multiworld } from '../../multiworld/multiworld.type';
import { ENGINE_WORDS } from './up.constants';
import type { LobbyPlan, UpPlan } from './up.type';

const lobbyWords = (plan: LobbyPlan, name: string): string => {
  if (plan.action === 'create') return `make lobby "${name}"`;
  if (plan.action === 'reuse') return `reuse lobby "${name}" and replace its host slots`;
  return `refuse: lobby "${name}" already exists (add --yes to reuse it)`;
};

const describePlan = (multiworld: Multiworld, { engine, games, lobby }: UpPlan, playerFiles: number): [string, string][] => [
  ['engine', `would ${ENGINE_WORDS[engine.action]} Archipelago ${engine.ap}.`],
  ...games.map((game): [string, string] => ['games', game.action === 'have' ? `${game.label} is already installed.` : `would install ${game.label}.`]),
  ['lobby', `would ${lobbyWords(lobby, multiworld.name)}.`],
  ['players', `would add ${playerFiles} player file${playerFiles === 1 ? '' : 's'} as host slots.`],
];

export { describePlan };
