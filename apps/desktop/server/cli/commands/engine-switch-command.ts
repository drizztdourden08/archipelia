/* @layer server @kind logic */
import type { CommandSpec } from '../cli.type';
import { engineIdRun } from './engine-id-run';

const engineSwitchCommand: CommandSpec = {
  group: 'engine',
  name: 'switch',
  usage: 'switch <id>',
  summary: 'make an installed engine the active one',
  flags: [],
  run: engineIdRun('switch'),
};

export { engineSwitchCommand };
