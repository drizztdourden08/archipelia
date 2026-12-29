/* @layer core @kind logic */
import { freePort } from '../../network/free-port';
import type { LobbyContext } from '../lobby-context.type';
import { hostedPorts } from './hosted-ports';
import { LAST_PORT, ROOM_PROBE_HOST } from './race-rooms.constants';

const isOpen = async (ctx: LobbyContext, port: number): Promise<boolean> =>
  !(await hostedPorts(ctx)).includes(port) && freePort(ROOM_PROBE_HOST, port).then(() => true, () => false);

const claimRoomPort = async (ctx: LobbyContext, from: number): Promise<number> => {
  for (let port = from; port <= LAST_PORT; port += 1) {
    if (ctx.roomPorts.has(port)) continue;
    ctx.roomPorts.add(port);
    if (await isOpen(ctx, port)) return port;
    ctx.roomPorts.delete(port);
  }
  throw new Error(`no port from ${from} up is free for a race room`);
};

export { claimRoomPort };
