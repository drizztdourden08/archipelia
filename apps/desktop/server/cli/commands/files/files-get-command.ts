/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { withLobby } from '../room/with-lobby';
import { getFile } from './get-file';

const USAGE = 'files get <lobby> <zip|spoiler|log|save|slot> [slot name] [--out <path>] [--yes]';

const filesGetCommand: CommandSpec = {
  group: 'files',
  name: 'get',
  usage: 'get <lobby> <zip|spoiler|log|save|slot> [slot name] [--out <path>] [--yes]',
  summary: 'download a file of the lobby; the default path is its name in this folder',
  flags: [{ name: 'out', value: '<path>', summary: 'where to save the file' }],
  run: (context) => withLobby(context, USAGE, async (client, lobby) => {
    const kind = context.words[1];
    if (!kind) {
      context.err(`Name the kind of file: ${USAGE}`);
      return EXIT.usage;
    }
    const slot = context.words.slice(2).join(' ');
    const request = { kind, ...(slot ? { slot } : {}), ...(context.flags.out ? { out: context.flags.out } : {}), overwrite: 'yes' in context.flags };
    const done = await getFile(client, lobby.id, request);
    return emitResult(context, done, () => context.out(`Saved ${done.path} (${done.bytes} bytes).`));
  }),
};

export { filesGetCommand };
