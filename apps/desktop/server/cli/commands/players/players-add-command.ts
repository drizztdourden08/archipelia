/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { needWords } from '../../lobby-ref/need-words';
import { withAdmin } from '../../target/with-admin';
import { addPlayers } from './add-players';

const playersAddCommand: CommandSpec = {
  group: 'players',
  name: 'add',
  usage: 'add <lobby> <file.yaml | folder> [--as <display name>]',
  summary: 'add player files (every .yaml or .yml of a folder) as host slots, after checking them',
  flags: [{ name: 'as', value: '<display name>', summary: 'the name the host shows under' }],
  run: async (context) => {
    if (!needWords(context, 'players add <lobby> <file.yaml | folder> [--as <display name>]', 2)) return EXIT.usage;
    const [lobby = '', path = ''] = context.words;
    const displayName = context.flags.as;
    return withAdmin(context, (client) => addPlayers(client, context, { lobby, path, ...(displayName ? { displayName } : {}) }));
  },
};

export { playersAddCommand };
