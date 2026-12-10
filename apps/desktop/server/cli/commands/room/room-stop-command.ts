/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { roomVerbRun } from './room-verb-run';

const roomStopCommand: CommandSpec = {
  group: 'room',
  name: 'stop',
  usage: 'stop <lobby>',
  summary: 'stop the room and keep its progress',
  flags: [],
  run: roomVerbRun('stop'),
};

export { roomStopCommand };
