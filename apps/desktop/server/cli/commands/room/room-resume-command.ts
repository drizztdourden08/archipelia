/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { roomVerbRun } from './room-verb-run';

const roomResumeCommand: CommandSpec = {
  group: 'room',
  name: 'resume',
  usage: 'resume <lobby>',
  summary: 'start a stopped room again from its saved progress',
  flags: [],
  run: roomVerbRun('resume'),
};

export { roomResumeCommand };
