/* @layer core @kind logic */
import type { HostTarget } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { claimRoomPort } from './claim-room-port';

const withRoomPort = async <T>(ctx: LobbyContext, target: HostTarget, host: (target: HostTarget) => Promise<T>): Promise<T> => {
  if (target.kind !== 'local') return host(target);
  const port = await claimRoomPort(ctx, target.port);
  try {
    return await host({ ...target, port });
  } finally {
    ctx.roomPorts.delete(port);
  }
};

export { withRoomPort };
