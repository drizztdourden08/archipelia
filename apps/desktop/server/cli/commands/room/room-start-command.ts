/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { jobProgress } from '../../progress/job-progress';
import { addressOf } from './address-of';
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
    if (!view) {
      context.err(`The room is still starting. Follow it with: archipelia-server watch ${lobby.name}`);
      return EXIT.failed;
    }
    if (view.phase === 'failed') {
      context.err(`The room did not start: ${view.failure?.message ?? 'no reason was given'}`);
      return EXIT.failed;
    }
    const address = view.room?.state === 'hosting' ? addressOf(view) : null;
    if (!address) {
      context.err(`The room is not up (the lobby is ${view.phase}).`);
      return EXIT.failed;
    }
    if (!context.json) context.out(`The room is up. Players connect to ${address}`);
    return EXIT.ok;
  }),
};

export { roomStartCommand };
