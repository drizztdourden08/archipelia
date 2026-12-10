/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import { addressOf } from './address-of';

const reportRoom = (context: CommandContext, lobbyName: string, view: AdminLobby | null): number => {
  if (!view) {
    context.err(`The room is still starting. Follow it with: archipelia-server watch ${lobbyName}`);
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
};

export { reportRoom };
