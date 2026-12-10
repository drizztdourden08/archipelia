/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CommandSpec } from '../../cli.type';
import { jobProgress } from '../../progress/job-progress';
import { reportRoom } from './report-room';
import { ROOM_TIMEOUT_MS } from './room.constants';
import { waitForRoom } from './wait-for-room';
import { withLobby } from './with-lobby';

const roomStartCommand: CommandSpec = {
  group: 'room',
  name: 'start',
  usage: 'start <lobby>',
  summary: 'generate the multiworld and host the room, then print the address',
  flags: [],
  run: (context) => withLobby(context, 'room start <lobby>', async (client, lobby) => {
    const progress = jobProgress(client, context);
    const waiting = waitForRoom(client, lobby.id, ROOM_TIMEOUT_MS);
    let view: AdminLobby | null;
    try {
      await client.call('lobby.start', { lobbyId: lobby.id });
      view = await waiting.done;
    } finally {
      waiting.stop();
      progress.stop();
    }
    if (context.json) context.out(JSON.stringify(view ?? null, null, 2));
    return reportRoom(context, lobby.name, view);
  }),
};

export { roomStartCommand };
