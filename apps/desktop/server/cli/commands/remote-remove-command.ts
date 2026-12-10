/* @layer server @kind logic */
import { EXIT } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { removeRemote } from '../remotes/remove-remote';

const remoteRemoveCommand: CommandSpec = {
  group: 'remote',
  name: 'remove',
  usage: 'remove <name>',
  summary: 'forget a saved remote server and its token copy',
  flags: [],
  run: async (context) => {
    const name = context.words[0];
    if (!name) {
      context.err('Name the remote: remote remove <name>');
      return EXIT.usage;
    }
    if (!(await removeRemote(context, name))) {
      context.err(`No remote is saved as "${name}".`);
      return EXIT.failed;
    }
    return emitResult(context, { name, removed: true }, () => context.out(`Removed remote "${name}".`));
  },
};

export { remoteRemoveCommand };
