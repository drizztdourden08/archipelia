/* @layer server @kind logic */
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { printTable } from '../output/print-table';
import { readRemotes } from '../remotes/read-remotes';

const remoteListCommand: CommandSpec = {
  group: 'remote',
  name: 'list',
  usage: 'list',
  summary: 'show the saved remote servers',
  flags: [],
  run: async (context) => {
    const entries = Object.entries(await readRemotes(context));
    const shown = entries.map(([name, remote]) => ({ name, url: remote.url, pin: remote.pin }));
    return emitResult(context, shown, () => {
      if (shown.length === 0) context.out('No remote is saved. Add one with remote add.');
      else printTable(context, ['NAME', 'URL', 'PIN'], shown.map((remote) => [remote.name, remote.url, remote.pin]));
    });
  },
};

export { remoteListCommand };
