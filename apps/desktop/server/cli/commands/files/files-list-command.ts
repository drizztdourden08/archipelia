/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { withLobby } from '../room/with-lobby';
import type { OutputEntry } from './files.type';

const filesListCommand: CommandSpec = {
  group: 'files',
  name: 'list',
  usage: 'list <lobby>',
  summary: 'list the files of the lobby: name, kind, size and slot',
  flags: [],
  run: (context) => withLobby(context, 'files list <lobby>', async (client, lobby) => {
    const result = (await client.call('output.list', { lobbyId: lobby.id })) as { files: OutputEntry[] };
    const rows = result.files.map((file) => [file.name, file.kind, String(file.size), file.slot ?? '']);
    return emitResult(context, result, () => printTable(context, ['NAME', 'KIND', 'SIZE', 'SLOT'], rows));
  }),
};

export { filesListCommand };
