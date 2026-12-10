/* @layer server @kind config */
import type { CommandInfo, CommandSpec } from '../cli.type';
import { engineInstallCommand } from './engine-install-command';
import { engineListCommand } from './engine-list-command';
import { engineRemoveCommand } from './engine-remove-command';
import { engineSwitchCommand } from './engine-switch-command';
import { filesGetCommand } from './files/files-get-command';
import { filesListCommand } from './files/files-list-command';
import { gamesCheckCommand } from './games/games-check-command';
import { gamesInstallCommand } from './games/games-install-command';
import { gamesListCommand } from './games/games-list-command';
import { gamesRemoveCommand } from './games/games-remove-command';
import { gamesSearchCommand } from './games/games-search-command';
import { gamesShowCommand } from './games/games-show-command';
import { gamesTemplateCommand } from './games/games-template-command';
import { helpCommand } from './help-command';
import { joinCommand } from './join/join-command';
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
import { remoteAddCommand } from './remote-add-command';
import { remoteListCommand } from './remote-list-command';
import { remoteRemoveCommand } from './remote-remove-command';
import { roomAddressCommand } from './room/room-address-command';
import { roomLogsCommand } from './room/room-logs-command';
import { roomResumeCommand } from './room/room-resume-command';
import { roomSendCommand } from './room/room-send-command';
import { roomStartCommand } from './room/room-start-command';
import { roomStopCommand } from './room/room-stop-command';
import { statusCommand } from './status-command';
import { tokenCommand } from './token-command';
import { upCommand } from './up/up-command';
import { watchCommand } from './watch/watch-command';
import { worldsAllowCommand } from './worlds/worlds-allow-command';
import { worldsDenyCommand } from './worlds/worlds-deny-command';
import { worldsListCommand } from './worlds/worlds-list-command';

const SERVE_INFO: readonly CommandInfo[] = [
  { group: '', name: 'start', usage: 'start', summary: 'run the lobby server (the default)', flags: [] },
  { group: '', name: 'health', usage: 'health', summary: 'exit 0 when the running server is healthy', flags: [] },
];

const COMMANDS: readonly CommandSpec[] = [
  tokenCommand, statusCommand, upCommand,
  engineListCommand, engineInstallCommand, engineSwitchCommand, engineRemoveCommand,
  remoteAddCommand, remoteListCommand, remoteRemoveCommand,
  gamesListCommand, gamesSearchCommand, gamesShowCommand, gamesInstallCommand, gamesRemoveCommand, gamesTemplateCommand, gamesCheckCommand,
  roomStartCommand, roomStopCommand, roomResumeCommand, roomSendCommand, roomLogsCommand, roomAddressCommand,
  filesListCommand, filesGetCommand, watchCommand, joinCommand,
  lobbyListCommand, lobbyShowCommand, lobbyCreateCommand, lobbySetCommand, lobbyLockCommand, lobbyUnlockCommand, lobbyInviteCommand, lobbyRotateCommand, lobbyCloseCommand,
  playersListCommand, playersAddCommand, playersRemoveCommand, playersApproveCommand, playersRefuseCommand, playersKickCommand, playersYamlCommand,
  worldsListCommand, worldsAllowCommand, worldsDenyCommand,
  helpCommand,
];

const CATALOG: readonly CommandInfo[] = [...SERVE_INFO, ...COMMANDS];

export { CATALOG, COMMANDS, SERVE_INFO };
