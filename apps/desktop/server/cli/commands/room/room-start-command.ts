/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { startRoom } from './start-room';
import { withLobby } from './with-lobby';

const roomStartCommand: CommandSpec = {
  group: 'room',
  name: 'start',
  usage: 'start <lobby>',
  summary: 'generate the multiworld and host the room, then print the address',
  flags: [],
  run: (context) => withLobby(context, 'room start <lobby>', async (client, lobby) => {
    const { view, address, problem } = await startRoom(client, context, lobby);
    if (context.json) context.out(JSON.stringify(view ?? null, null, 2));
    if (problem) {
      context.err(problem);
      return EXIT.failed;
    }
    if (!context.json) context.out(`The room is up. Players connect to ${address}`);
    return EXIT.ok;
  }),
};

export { roomStartCommand };
