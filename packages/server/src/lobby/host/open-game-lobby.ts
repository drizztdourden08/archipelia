/* @layer core @kind logic */
import type { LobbyOpen } from '@drizztdourden08/archipelia-lobby-protocol';
import { hashToken, newToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { allowsUnlisted } from './allows-unlisted';
import { createLobby } from './create-lobby';

const openGameLobby = async (ctx: LobbyContext, { lobby: wanted, setup }: LobbyOpen): Promise<{ lobby: Lobby; hostToken: string }> => {
  const { name, play, room, listed, builds } = wanted;
  const hostToken = newToken();
  const lobby = await createLobby(ctx, {
    name,
    kind: { play, room },
    setup,
    ...(builds ? { builds } : {}),
    hostTokenHash: hashToken(hostToken),
    options: { admission: 'open', allowUnlisted: allowsUnlisted(wanted), listed: listed === true },
  });
  return { lobby, hostToken };
};

export { openGameLobby };
