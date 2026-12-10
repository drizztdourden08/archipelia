/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';

const listing = (lobbies: readonly AdminLobby[]): string =>
  (lobbies.length === 0 ? 'There is no lobby yet.' : `The lobbies are: ${lobbies.map((lobby) => `${lobby.name} (${lobby.id})`).join(', ')}.`);

const resolveLobby = async (client: AdminClient, ref: string): Promise<{ id: string; name: string }> => {
  const lobbies = (await client.call('lobby.list')) as AdminLobby[];
  const wanted = ref.trim().toLowerCase();
  const byId = lobbies.filter((lobby) => lobby.id.toLowerCase() === wanted);
  const found = byId.length > 0 ? byId : lobbies.filter((lobby) => lobby.name.toLowerCase() === wanted);
  const [first] = found;
  if (!first) throw new Error(`No lobby is called or has the id "${ref}". ${listing(lobbies)}`);
  if (found.length > 1) throw new Error(`More than one lobby is called "${ref}". Use the id. ${listing(found)}`);
  return { id: first.id, name: first.name };
};

export { resolveLobby };
