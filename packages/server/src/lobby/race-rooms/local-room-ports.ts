/* @layer core @kind logic */
import { hostedPorts } from './hosted-ports';
import type { RoomPortContext } from './race-rooms.type';

const localRoomPorts = ({ book }: Pick<RoomPortContext, 'book'>): Promise<number[]> =>
  hostedPorts({ book: { list: async () => (await book.list()).filter(({ options }) => options.room.kind === 'local') } });

export { localRoomPorts };
