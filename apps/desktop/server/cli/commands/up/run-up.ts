/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import type { Multiworld } from '../../multiworld/multiworld.type';
import { checkYamlFiles } from '../players/check-yaml-files';
import { startRoom } from '../room/start-room';
import { applyEngine } from './apply-engine';
import { applyGames } from './apply-games';
import { applyLobby } from './apply-lobby';
import { gatherPlan } from './gather-plan';
import { refuseIssues } from './refuse-issues';
import { reportStep } from './report-step';
import type { PlayerFiles } from './up.type';

const raiseRoom = async (client: AdminClient, context: CommandContext, lobby: { id: string; name: string }): Promise<number> => {
  const { address, problem } = await startRoom(client, context, lobby);
  if (problem) {
    context.err(problem);
    return EXIT.failed;
  }
  reportStep(context, 'room', `The room is up. Players connect to ${address}`, { address });
  return EXIT.ok;
};

const runUp = async (client: AdminClient, context: CommandContext, multiworld: Multiworld, players: PlayerFiles): Promise<number> => {
  if (players.issues.length > 0) return refuseIssues(context, players.issues);
  const plan = await gatherPlan(client, multiworld, 'yes' in context.flags);
  if (plan.lobby.action === 'refuse') {
    context.err(`A lobby called "${multiworld.name}" already exists. Add --yes to reuse it and replace its host slots.`);
    return EXIT.failed;
  }
  await applyEngine(client, context, plan.engine);
  await applyGames(client, context, plan.games);
  const report = await checkYamlFiles(client, players.files);
  if (!report.ok) return refuseIssues(context, report.issues);
  const lobby = await applyLobby(client, context, plan.lobby, multiworld);
  await client.call('host.slot.add', { lobbyId: lobby.id, slots: report.slots });
  reportStep(context, 'players', `Added ${report.slots.map((slot) => `${slot.name} (${slot.game})`).join(', ')}.`, { slots: report.slots.map((slot) => slot.name) });
  return context.flags.start === undefined ? EXIT.ok : raiseRoom(client, context, lobby);
};

export { runUp };
