/* @layer core @kind logic */
import type { Duplex } from 'node:stream';
import type { Peer, RequestHead } from '../listener.type';
import { forwardRoom } from './forward-room';
import { HOME_PATH } from './home.constants';
import type { HomeRoute } from './home.type';
import { serveHome } from './serve-home';

const routeHome = (socket: Duplex, head: RequestHead, peer: Peer, { home, upgraded }: HomeRoute): Promise<void> =>
  (head.path === HOME_PATH ? serveHome(socket, head, peer, home) : forwardRoom(socket, head, home, upgraded));

export { routeHome };
