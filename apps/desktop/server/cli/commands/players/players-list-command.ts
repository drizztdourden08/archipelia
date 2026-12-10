/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { runOnFetchedLobby } from '../../lobby-ref/run-on-fetched-lobby';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { memberRows } from './member-rows';

const playersListCommand: CommandSpec = {
  group: 'players',
  name: 'list',
  usage: 'list <lobby>',
  summary: 'list the members of a lobby and their slots',
  flags: [],
  run: (context) => runOnFetchedLobby(context, 'players list <lobby>', 1, (_client, { members }) => emitResult(context, members, () => {
    const rows = memberRows(members);
    if (rows.length === 0) context.out('No member has joined yet.');
    else printTable(context, ['MEMBER', 'NAME', 'ADMISSION', 'SLOT', 'GAME', 'STATE'], rows);
  })),
};

export { playersListCommand };
