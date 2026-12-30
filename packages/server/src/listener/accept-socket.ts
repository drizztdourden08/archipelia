/* @layer core @kind logic */
import type { Duplex } from 'node:stream';
import { acceptUpgrade } from './accept-upgrade';
import { isHomeRoute } from './home/is-home-route';
import { routeHome } from './home/route-home';
import type { AcceptDeps, Peer } from './listener.type';
import { readHead } from './read-head';

const acceptSocket = async (socket: Duplex, peer: Peer, deps: AcceptDeps) => {
  const head = await readHead(socket);
  if (peer.secure && deps.home && isHomeRoute(head.path)) return routeHome(socket, head, peer, { home: deps.home, upgraded: deps.upgraded });
  return acceptUpgrade(socket, head, peer, deps);
};

export { acceptSocket };
