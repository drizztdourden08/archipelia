/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { runOnFetchedLobby } from '../../lobby-ref/run-on-fetched-lobby';
import { emitResult } from '../../output/emit-result';
import { printLobby } from './print-lobby';

const lobbyShowCommand: CommandSpec = {
  group: 'lobby',
  name: 'show',
  usage: 'show <lobby>',
  summary: 'show a lobby: phase, options, members, slots and the invite',
  flags: [],
  run: (context) => runOnFetchedLobby(context, 'lobby show <lobby>', 1, (_client, lobby) => (
    emitResult(context, lobby, () => printLobby(context, lobby))
  )),
};

export { lobbyShowCommand };
