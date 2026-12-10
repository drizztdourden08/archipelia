/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { adminFirst } from '../../target/admin-first';
import type { GameRow } from './games.type';
import { installSourceOf } from './install-source-of';
import { installViaAdmin } from './install-via-admin';
import { installViaCore } from './install-via-core';

const gamesInstallCommand: CommandSpec = {
  group: 'games',
  name: 'install',
  usage: 'install <id | name | file.apworld> [--version <v>] [--yes]',
  summary: 'install a game from the catalog, an official game by id or name, or an .apworld file on this machine',
  flags: [{ name: 'version', value: '<v>', summary: 'the game version to install (the latest when left out)' }],
  run: async (context) => {
    const word = context.words[0];
    if (!word) {
      context.err('Name the game or the file: games install <id | file.apworld>. Look for ids with games search.');
      return EXIT.usage;
    }
    const source = await installSourceOf(word);
    const installed = await adminFirst<GameRow | null>(
      context,
      (client) => installViaAdmin(client, context, source),
      (core) => installViaCore(core, context, source),
    );
    if (installed === null) return EXIT.failed;
    return emitResult(context, installed, () => context.out(`${installed.game} ${installed.version} is installed.`));
  },
};

export { gamesInstallCommand };
