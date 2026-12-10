/* @layer server @kind logic */
import { DOMAIN } from '@archipelia/model';
import { ADMIN_TOKEN_FILE } from '@archipelia/server';
import { createNodeDomains } from '@archipelia/server/node';
import { EXIT } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';

const tokenCommand: CommandSpec = {
  group: '',
  name: 'token',
  usage: 'token',
  summary: 'print the path of the admin token file',
  flags: [],
  run: async (context) => {
    const files = createNodeDomains(context.dataDir).domain(DOMAIN.server);
    const path = files.path(ADMIN_TOKEN_FILE);
    const present = await files.exists(ADMIN_TOKEN_FILE);
    const code = emitResult(context, { path, present }, () => context.out(path));
    if (present) return code;
    context.err('That file does not exist yet. Start the server once and it makes the token.');
    return EXIT.failed;
  },
};

export { tokenCommand };
