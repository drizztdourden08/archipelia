/* @layer electron-main @kind logic */
import { LOBBY_PATH } from '@drizztdourden08/archipelia-lobby-protocol';
import { createSocketTransport } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { ServerTarget } from '@drizztdourden08/archipelia-lobby-protocol';
import type { KnownLobbies } from '../lobbies.type';
import { upgradeSocket } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { openTrustedSocket } from './open-trusted-socket';

const openLobbyTransport = async (target: ServerTarget, pins?: KnownLobbies) => {
  const socket = await openTrustedSocket(target, pins);
  await upgradeSocket(socket, target, LOBBY_PATH);
  return createSocketTransport(socket, { client: true });
};

export { openLobbyTransport };
