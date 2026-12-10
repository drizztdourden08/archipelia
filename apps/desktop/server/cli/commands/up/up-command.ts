/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { needWords } from '../../lobby-ref/need-words';
import { readMultiworld } from '../../multiworld/read-multiworld';
import { needServer } from '../games/need-server';
import { dryRunUp } from './dry-run-up';
import { readPlayerFiles } from './read-player-files';
import { reportStep } from './report-step';
import { runUp } from './run-up';

const upCommand: CommandSpec = {
  group: '',
  name: 'up',
  usage: 'up <file> [--dry-run] [--start] [--yes]',
  summary: 'set up a whole multiworld from one YAML or JSON file: engine, games, lobby, players, options',
  flags: [
    { name: 'dry-run', summary: 'check the file and print the plan without changing anything' },
    { name: 'start', summary: 'run the room when the setup is done and print the address' },
  ],
  run: async (context) => {
    if (!needWords(context, 'up <file> [--dry-run] [--start] [--yes]', 1)) return EXIT.usage;
    const multiworld = await readMultiworld(context.words[0] ?? '');
    const players = await readPlayerFiles(multiworld.players);
    reportStep(context, 'file', `${context.words[0]} is read: lobby "${multiworld.name}", ${multiworld.games.length} game(s), ${players.files.length} player file(s).`);
    return needServer(context, 'up', (client) => (context.flags['dry-run'] === undefined ? runUp : dryRunUp)(client, context, multiworld, players));
  },
};

export { upCommand };
