/* @layer server @kind config */
import type { CommandInfo, CommandSpec } from '../cli.type';
import { engineInstallCommand } from './engine-install-command';
import { lobbyCloseCommand } from './lobby/lobby-close-command';
import { lobbyCreateCommand } from './lobby/lobby-create-command';
import { lobbyInviteCommand } from './lobby/lobby-invite-command';
import { lobbyListCommand } from './lobby/lobby-list-command';
import { lobbyLockCommand } from './lobby/lobby-lock-command';
import { lobbyRotateCommand } from './lobby/lobby-rotate-command';
import { lobbySetCommand } from './lobby/lobby-set-command';
import { lobbyShowCommand } from './lobby/lobby-show-command';
import { lobbyUnlockCommand } from './lobby/lobby-unlock-command';
import { playersAddCommand } from './players/players-add-command';
import { playersApproveCommand } from './players/players-approve-command';
import { playersKickCommand } from './players/players-kick-command';
import { playersListCommand } from './players/players-list-command';
import { playersRefuseCommand } from './players/players-refuse-command';
import { playersRemoveCommand } from './players/players-remove-command';
import { playersYamlCommand } from './players/players-yaml-command';
import { worldsAllowCommand } from './worlds/worlds-allow-command';
import { worldsDenyCommand } from './worlds/worlds-deny-command';
import { worldsListCommand } from './worlds/worlds-list-command';
import { engineListCommand } from './engine-list-command';
import { engineRemoveCommand } from './engine-remove-command';
import { engineSwitchCommand } from './engine-switch-command';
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
  lobbyListCommand, lobbyShowCommand, lobbyCreateCommand, lobbySetCommand, lobbyLockCommand, lobbyUnlockCommand, lobbyInviteCommand, lobbyRotateCommand, lobbyCloseCommand,
  playersListCommand, playersAddCommand, playersRemoveCommand, playersApproveCommand, playersRefuseCommand, playersKickCommand, playersYamlCommand,
  worldsListCommand, worldsAllowCommand, worldsDenyCommand,
  helpCommand,
];

const CATALOG: readonly CommandInfo[] = [...SERVE_INFO, ...COMMANDS];

export { CATALOG, COMMANDS, SERVE_INFO };
