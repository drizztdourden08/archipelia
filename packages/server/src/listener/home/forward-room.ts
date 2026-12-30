/* @layer core @kind logic */
import { connect } from 'node:net';
import { finished } from 'node:stream';
import type { Duplex } from 'node:stream';
import { FORBIDDEN, HEAD_END, LOOPBACK_HOST, NOT_FOUND, UPGRADE_REQUIRED } from '../listener.constants';
import type { RequestHead } from '../listener.type';
import { REQUEST_LINE, ROOM_PATH, ROOM_REQUEST_LINE } from './home.constants';
import type { HomeDeps } from './home.type';

const refusalOf = ({ method, headers }: RequestHead): string | null => {
  if (method !== 'GET' || headers.upgrade?.toLowerCase() !== 'websocket') return UPGRADE_REQUIRED;
  return headers.origin === undefined ? null : FORBIDDEN;
};

const pipeToRoom = (socket: Duplex, port: number, head: RequestHead, upgraded: () => void) => {
  const room = connect(port, LOOPBACK_HOST);
  room.on('error', () => socket.destroy());
  room.once('close', () => socket.end());
  finished(socket, () => room.destroy());
  room.once('connect', () => {
    upgraded();
    room.write(`${head.raw.replace(REQUEST_LINE, ROOM_REQUEST_LINE)}${HEAD_END}`, 'latin1');
    socket.pipe(room);
    room.pipe(socket);
  });
};

const forwardRoom = async (socket: Duplex, head: RequestHead, home: HomeDeps, upgraded: () => void): Promise<void> => {
  const port = Number(ROOM_PATH.exec(head.path)?.[1]);
  const refusal = refusalOf(head) ?? ((await home.roomPorts()).includes(port) ? null : NOT_FOUND);
  if (refusal === null) return pipeToRoom(socket, port, head, upgraded);
  socket.end(refusal);
  socket.resume();
  return undefined;
};

export { forwardRoom };
