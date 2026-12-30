/* @layer core @kind logic */
import type { Duplex } from 'node:stream';
import { LOBBY_PATH, PRE_WELCOME_MAX_MESSAGE_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import { createSocketTransport, upgradeResponse } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { createLobbyConnection } from '../lobby/link/create-lobby-connection';
import { ADMIN_MAX_BYTES } from './admin/admin.constants';
import { createAdminConnection } from './admin/create-admin-connection';
import { ADMIN_PATH, FORBIDDEN, NOT_FOUND, UPGRADE_REQUIRED } from './listener.constants';
import type { AcceptDeps, Peer, RequestHead } from './listener.type';
import { reachedHost } from './reached-host';

const acceptUpgrade = (socket: Duplex, head: RequestHead, peer: Peer, deps: AcceptDeps): void => {
  const key = head.headers['sec-websocket-key'];
  if (head.headers.upgrade?.toLowerCase() !== 'websocket' || !key) {
    socket.end(UPGRADE_REQUIRED);
    return;
  }
  if (head.headers.origin !== undefined) {
    socket.end(FORBIDDEN);
    return;
  }
  if (head.path !== LOBBY_PATH && head.path !== ADMIN_PATH) {
    socket.end(NOT_FOUND);
    return;
  }
  socket.write(upgradeResponse(key));
  deps.upgraded();
  const limit = { bytes: head.path === ADMIN_PATH ? ADMIN_MAX_BYTES : PRE_WELCOME_MAX_MESSAGE_BYTES };
  const transport = createSocketTransport(socket, { maxMessageBytes: () => limit.bytes });
  if (head.path === ADMIN_PATH) createAdminConnection({ ...deps.admin, limiter: deps.limiter, homeOnly: deps.home !== undefined }, transport, peer);
  else createLobbyConnection({
    protocol: deps.admin.service.protocol, limiter: deps.limiter, transport, address: peer.address, reachedHost: reachedHost(head.headers.host),
    keepAlive: transport, limit, drained: transport.drained, log: deps.log,
  });
  socket.resume();
};

export { acceptUpgrade };
