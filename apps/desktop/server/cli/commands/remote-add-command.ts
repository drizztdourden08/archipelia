/* @layer server @kind logic */
import { EXIT } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { saveRemote } from '../remotes/save-remote';

const remoteAddCommand: CommandSpec = {
  group: 'remote',
  name: 'add',
  usage: 'add <name> <wss-url> --pin <sha256> --token-file <path>',
  summary: 'save a remote server; its token is copied to a private file',
  flags: [
    { name: 'pin', value: '<sha256>', summary: 'the SHA-256 fingerprint of the server certificate' },
    { name: 'token-file', value: '<path>', summary: 'the admin token file of that server' },
  ],
  run: async (context) => {
    const [name, url] = context.words;
    const { pin, 'token-file': tokenFile } = context.flags;
    if (!name || !url || !pin || !tokenFile) {
      context.err('Give a name, an address, a pin and a token file: remote add <name> <wss-url> --pin <sha256> --token-file <path>');
      return EXIT.usage;
    }
    const saved = await saveRemote(context, name, { url, pin, tokenFile });
    return emitResult(context, { name, url, tokenFile: saved }, () => context.out(`Saved remote "${name}". Use it with --server ${name}.`));
  },
};

export { remoteAddCommand };
