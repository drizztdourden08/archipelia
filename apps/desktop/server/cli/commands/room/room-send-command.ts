/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { sendRoomLine } from './send-room-line';
import { withLobby } from './with-lobby';

const roomSendCommand: CommandSpec = {
  group: 'room',
  name: 'send',
  usage: 'send <lobby> "<line>"',
  summary: 'send a console command to the room, such as /release or /hint',
  flags: [],
  run: (context) => withLobby(context, 'room send <lobby> "<line>"', async (client, lobby) => {
    const line = context.words.slice(1).join(' ').trim();
    if (!line) {
      context.err('Give the line to send: room send <lobby> "<line>"');
      return EXIT.usage;
    }
    const result = await sendRoomLine(client, lobby.id, line);
    return emitResult(context, result, () => context.out(`Sent to the room of ${lobby.name}: ${line}`));
  }),
};

export { roomSendCommand };
