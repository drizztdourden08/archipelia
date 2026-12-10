/* @layer server @kind logic */
import type { CommandSpec } from '../cli.type';
import { engineIdRun } from './engine-id-run';

const engineRemoveCommand: CommandSpec = {
  group: 'engine',
  name: 'remove',
  usage: 'remove <id>',
  summary: 'delete an installed engine',
  flags: [],
  run: engineIdRun('remove'),
};

export { engineRemoveCommand };
