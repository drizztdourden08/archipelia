/* @layer server @kind logic */
import { access, writeFile } from 'node:fs/promises';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { needServer } from './need-server';

const exists = (path: string): Promise<boolean> => access(path).then(() => true, () => false);

const gamesTemplateCommand: CommandSpec = {
  group: 'games',
  name: 'template',
  usage: 'template <game> [--name <n>] [--out <file>]',
  summary: 'write the player YAML template of a game (needs a running server)',
  flags: [
    { name: 'name', value: '<n>', summary: 'the player name written into the file' },
    { name: 'out', value: '<file>', summary: 'write to this file instead of the screen' },
  ],
  run: async (context) => {
    const game = context.words.join(' ');
    if (!game) {
      context.err('Name the game: games template <game> [--name <n>] [--out <file>].');
      return EXIT.usage;
    }
    const target = context.flags.out;
    if (target && (await exists(target)) && context.flags.yes === undefined) {
      context.err(`${target} already exists. Add --yes to overwrite it.`);
      return EXIT.failed;
    }
    const name = context.flags.name;
    const { yaml } = await needServer(context, 'games template', async (client) => (await client.call('yaml.template', { game, ...(name ? { name } : {}) })) as { yaml: string });
    if (target) await writeFile(target, yaml, 'utf8');
    return emitResult(context, { yaml, ...(target ? { out: target } : {}) }, () => (target ? context.out(`The template is written to ${target}.`) : (context.raw ?? context.out)(yaml)));
  },
};

export { gamesTemplateCommand };
