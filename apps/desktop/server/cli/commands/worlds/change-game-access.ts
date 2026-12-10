/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { GameAccess } from './worlds.type';

const sameGame = (left: string, right: string): boolean => left.toLowerCase() === right.toLowerCase();

const nextList = (lobby: AdminLobby, game: string, allowed: boolean): string[] => {
  const list = lobby.options.allowedGames ?? [];
  if (allowed) return list.length === 0 || list.some((entry) => sameGame(entry, game)) ? list : [...list, game];
  if (list.length === 0) throw new Error('No game list is set, so every game is allowed. Name the games you want with worlds allow first.');
  const kept = list.filter((entry) => !sameGame(entry, game));
  if (kept.length === 0) throw new Error(`Denying ${game} would empty the list, and an empty list allows every game. Allow another game first.`);
  return kept;
};

const changeGameAccess = async (client: AdminClient, lobby: AdminLobby, game: string, allowed: boolean): Promise<GameAccess> => {
  const allowedGames = nextList(lobby, game, allowed);
  if (allowedGames.join('\n') !== (lobby.options.allowedGames ?? []).join('\n')) await client.call('lobby.update', { lobbyId: lobby.id, options: { allowedGames } });
  const unlisted = lobby.worlds.filter((world) => sameGame(world.game, game) && world.trust.level === 'unlisted');
  await Promise.all(unlisted.map((world) => client.call('world.consent', { lobbyId: lobby.id, sha256: world.sha256, allowed })));
  return { allowedGames, consented: unlisted.length };
};

export { changeGameAccess };
