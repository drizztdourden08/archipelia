/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';

const sendRoomLine = (client: AdminClient, lobbyId: string, line: string): Promise<unknown> => client.call('room.command', { lobbyId, line });

export { sendRoomLine };
