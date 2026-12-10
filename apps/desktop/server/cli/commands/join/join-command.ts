/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { JOIN_USAGE } from './join.constants';
import { parseJoinArgs } from './parse-join-args';
import { runJoin } from './run-join';

const joinCommand: CommandSpec = {
  group: '',
  name: 'join',
  usage: JOIN_USAGE.replace(/^join /, ''),
  summary: 'join the lobby of another host from this terminal, send your YAML files and fetch your patch files',
  flags: [
    { name: 'apworld', value: '<file.apworld>', summary: 'an apworld to send when the host does not have the game; repeat for more' },
    { name: 'name', value: '<name>', summary: 'the name other players see (default: your first player)' },
    { name: 'out', value: '<folder>', summary: 'where to save your patch files (default: this folder)' },
    { name: 'trust', value: '<sha256>', summary: 'trust the host certificate with this fingerprint without asking' },
  ],
  run: async (context) => {
    const args = parseJoinArgs(context);
    if (typeof args === 'string') {
      context.err(`${args}\nUsage: ${JOIN_USAGE}`);
      return EXIT.usage;
    }
    try {
      return await runJoin(context, args);
    } catch (error) {
      context.err(error instanceof Error ? error.message : String(error));
      return EXIT.failed;
    }
  },
};

export { joinCommand };
