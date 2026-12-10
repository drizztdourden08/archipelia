/* @layer protocol @kind logic */
import type { ServerTarget } from '../../admin/admin.type';
import { LOBBY_PATH } from '../../protocol/protocol.constants';
import { upgradeSocket } from '../admin/upgrade-socket';
import { createSocketTransport } from '../transport/create-socket-transport';
import type { KnownHosts } from './join.type';
import { openTrustedSocket } from './open-trusted-socket';

const openLobbyTransport = async (target: ServerTarget, pins?: KnownHosts) => {
  const socket = await openTrustedSocket(target, pins);
  await upgradeSocket(socket, target, LOBBY_PATH);
  return createSocketTransport(socket, { client: true });
};

export { openLobbyTransport };
