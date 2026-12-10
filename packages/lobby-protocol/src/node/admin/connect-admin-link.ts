/* @layer protocol @kind logic */
import type { ServerTarget } from '../../admin/admin.type';
import { createSocketTransport } from '../transport/create-socket-transport';
import type { AdminLink } from './admin.type';
import { openSocket } from './open-socket';
import { upgradeSocket } from './upgrade-socket';

const connectAdminLink = async (target: ServerTarget, pin?: string): Promise<AdminLink> => {
  const socket = await openSocket(target, pin);
  await upgradeSocket(socket, target);
  const transport = createSocketTransport(socket, { client: true });
  return { send: transport.send, close: () => transport.close(), listen: transport.listen };
};

export { connectAdminLink };
