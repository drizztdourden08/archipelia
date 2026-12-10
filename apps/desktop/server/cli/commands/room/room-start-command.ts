/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { jobProgress } from '../../progress/job-progress';
import { addressOf } from './address-of';
import { ROOM_TIMEOUT_MS } from './room.constants';
import { withLobby } from './with-lobby';

const roomStartCommand: CommandSpec = {
  group: 'room',
  name: 'start',
  usage: 'start <lobby>',
  summary: 'generate the multiworld and host the room, then print the address',
  flags: [],
  run: (context) => withLobby(context, 'room start <lobby>', async (client, lobby) => {
    const progress = jobProgress(client, context);
    let view: AdminLobby | null;
    try {
      view = (await client.call('lobby.start', { lobbyId: lobby.id }, { timeoutMs: ROOM_TIMEOUT_MS })) as AdminLobby | null;
    } finally {
      progress.stop();
    }
    if (context.json) context.out(JSON.stringify(view ?? null, null, 2));
    if (view?.phase === 'failed') {
      context.err(`The room did not start: ${view.failure?.message ?? 'no reason was given'}`);
      return EXIT.failed;
    }
    const address = view?.room?.state === 'hosting' ? addressOf(view) : null;
    if (!address) {
      context.err(`The room is not up yet (the lobby is ${view?.phase ?? 'unknown'}).`);
      return EXIT.failed;
    }
    if (!context.json) context.out(`The room is up. Players connect to ${address}`);
    return EXIT.ok;
  }),
};

export { roomStartCommand };
