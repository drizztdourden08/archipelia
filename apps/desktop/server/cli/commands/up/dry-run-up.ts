/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import type { Multiworld } from '../../multiworld/multiworld.type';
import { checkYamlFiles } from '../players/check-yaml-files';
import { describePlan } from './describe-plan';
import { gatherPlan } from './gather-plan';
import { refuseIssues } from './refuse-issues';
import { reportStep } from './report-step';
import type { PlayerFiles } from './up.type';

const dryRunUp = async (client: AdminClient, context: CommandContext, multiworld: Multiworld, players: PlayerFiles): Promise<number> => {
  const plan = await gatherPlan(client, multiworld, 'yes' in context.flags);
  describePlan(multiworld, plan.engine, plan.games, plan.lobby, players.files.length).forEach(([step, message]) => reportStep(context, step, message, { dryRun: true }));
  if (context.flags.start !== undefined) reportStep(context, 'room', 'would start the room and print the address.', { dryRun: true });
  const gamesReady = plan.games.every((game) => game.action === 'have');
  const issues = gamesReady ? (await checkYamlFiles(client, players.files)).issues : players.issues;
  if (!gamesReady) reportStep(context, 'players', 'The check against the games runs once they are installed.', { dryRun: true });
  if (issues.length > 0) return refuseIssues(context, issues);
  if (plan.lobby.action === 'refuse') {
    context.err(`A lobby called "${multiworld.name}" already exists. Add --yes to reuse it and replace its host slots.`);
    return EXIT.failed;
  }
  reportStep(context, 'dry-run', 'The file is valid. Nothing was changed.', { dryRun: true });
  return EXIT.ok;
};

export { dryRunUp };
