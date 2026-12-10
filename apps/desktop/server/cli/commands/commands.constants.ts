/* @layer server @kind config */
import type { CommandInfo, CommandSpec } from '../cli.type';
import { engineInstallCommand } from './engine-install-command';
import { engineListCommand } from './engine-list-command';
import { engineRemoveCommand } from './engine-remove-command';
import { engineSwitchCommand } from './engine-switch-command';
import { gamesCheckCommand } from './games/games-check-command';
import { gamesInstallCommand } from './games/games-install-command';
import { gamesListCommand } from './games/games-list-command';
import { gamesRemoveCommand } from './games/games-remove-command';
import { gamesSearchCommand } from './games/games-search-command';
import { gamesShowCommand } from './games/games-show-command';
import { gamesTemplateCommand } from './games/games-template-command';
import { helpCommand } from './help-command';
import { remoteAddCommand } from './remote-add-command';
import { remoteListCommand } from './remote-list-command';
import { remoteRemoveCommand } from './remote-remove-command';
import { statusCommand } from './status-command';
import { tokenCommand } from './token-command';

const SERVE_INFO: readonly CommandInfo[] = [
  { group: '', name: 'start', usage: 'start', summary: 'run the lobby server (the default)', flags: [] },
  { group: '', name: 'health', usage: 'health', summary: 'exit 0 when the running server is healthy', flags: [] },
];

const COMMANDS: readonly CommandSpec[] = [
  tokenCommand, statusCommand,
  engineListCommand, engineInstallCommand, engineSwitchCommand, engineRemoveCommand,
  remoteAddCommand, remoteListCommand, remoteRemoveCommand,
  gamesListCommand, gamesSearchCommand, gamesShowCommand, gamesInstallCommand, gamesRemoveCommand, gamesTemplateCommand, gamesCheckCommand,
  helpCommand,
];

const CATALOG: readonly CommandInfo[] = [...SERVE_INFO, ...COMMANDS];

export { CATALOG, COMMANDS, SERVE_INFO };
