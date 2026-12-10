/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { addressOf } from './address-of';
import { withLobby } from './with-lobby';

const roomAddressCommand: CommandSpec = {
  group: 'room',
  name: 'address',
  usage: 'address <lobby>',
  summary: 'print the host and port players connect to',
  flags: [],
  run: (context) => withLobby(context, 'room address <lobby>', async (client, lobby) => {
    const address = addressOf((await client.call('lobby.get', { lobbyId: lobby.id })) as AdminLobby | null);
    if (!address) {
      context.err(`The lobby ${lobby.name} has no room yet. Start it with: room start ${lobby.name}`);
      return EXIT.failed;
    }
    return emitResult(context, { address }, () => context.out(address));
  }),
};

export { roomAddressCommand };
