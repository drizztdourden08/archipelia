/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import type { GameRow, InstallSource } from '../games/games.type';
import { installViaAdmin } from '../games/install-via-admin';
import { reportStep } from './report-step';
import type { GameAction } from './up.type';

const sourceOf = (action: GameAction): InstallSource =>
  (action.wish.kind === 'file' ? { kind: 'file', path: action.wish.path } : { kind: 'id', id: action.wish.apworld });

const versionOf = (action: GameAction): string => (action.wish.kind === 'catalog' ? action.wish.version ?? '' : '');

const installGame = async (client: AdminClient, context: CommandContext, action: GameAction): Promise<void> => {
  reportStep(context, 'games', `Installing ${action.label}.`);
  const row: GameRow | null = await installViaAdmin(client, { ...context, flags: { ...context.flags, version: versionOf(action) } }, sourceOf(action));
  if (row === null) throw new Error(`${action.label} needs extra Python packages. Look at them with "games install ${action.label}", then run up again with --yes.`);
  reportStep(context, 'games', `${row.game} ${row.version} is installed.`);
};

const applyGames = async (client: AdminClient, context: CommandContext, actions: readonly GameAction[]): Promise<void> => {
  for (const action of actions) {
    if (action.action === 'have') reportStep(context, 'games', `${action.label} is already installed.`);
    else await installGame(client, context, action);
  }
  if (actions.length === 0) reportStep(context, 'games', 'The file lists no game to install.');
};

export { applyGames };
