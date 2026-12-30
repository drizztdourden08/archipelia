/* @layer core @kind logic */
import type { Duplex } from 'node:stream';
import { BAD_REQUEST, FORBIDDEN } from '../listener.constants';
import type { Peer, RequestHead } from '../listener.type';
import type { HomeDeps } from './home.type';
import { isHomeAddress } from './is-home-address';

const okResponse = (body: string): string =>
  `HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: ${Buffer.byteLength(body)}\r\nConnection: close\r\n\r\n${body}`;

const responseTo = async ({ method, headers }: RequestHead, peer: Peer, home: HomeDeps): Promise<string> => {
  if (headers.origin !== undefined || !isHomeAddress(peer.address)) return FORBIDDEN;
  if (method !== 'GET' || headers.upgrade !== undefined) return BAD_REQUEST;
  return okResponse(await home.answer());
};

const serveHome = async (socket: Duplex, head: RequestHead, peer: Peer, home: HomeDeps): Promise<void> => {
  socket.end(await responseTo(head, peer, home));
  socket.resume();
};

export { serveHome };
