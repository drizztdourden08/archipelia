/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { resolveLobby } from './resolve-lobby';

const fetchLobby = async (client: AdminClient, ref: string): Promise<AdminLobby> => {
  const { id } = await resolveLobby(client, ref);
  return (await client.call('lobby.get', { lobbyId: id })) as AdminLobby;
};

export { fetchLobby };
