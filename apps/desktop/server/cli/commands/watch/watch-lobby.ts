/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import { describeChange } from './describe-change';

const watchLobby = async (
  client: AdminClient, lobby: { id: string; name: string }, context: Pick<CommandContext, 'json' | 'out'>, onClosed: () => void,
): Promise<() => void> => {
  let before = (await client.call('lobby.get', { lobbyId: lobby.id })) as AdminLobby | null;
  if (!context.json && before) context.out(`Watching ${lobby.name} (${before.phase}).`);
  return client.on('lobby.detail', (message) => {
    const after = message.lobby as AdminLobby | null;
    if (!after || after.id !== lobby.id) return;
    const changes = before ? describeChange(before, after) : [];
    before = after;
    if (context.json && changes.length > 0) context.out(JSON.stringify({ lobbyId: lobby.id, changes, lobby: after }));
    else if (!context.json) changes.forEach((line) => context.out(line));
    if (after.phase === 'closed') onClosed();
  });
};

export { watchLobby };
