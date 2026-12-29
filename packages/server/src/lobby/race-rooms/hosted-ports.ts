/* @layer core @kind logic */
import type { RoomPortContext } from './race-rooms.type';

const hostedPorts = async ({ book }: Pick<RoomPortContext, 'book'>): Promise<number[]> => {
  const rooms = (await book.list()).flatMap(({ room, raceRooms = [] }) => [...(room ? [room] : []), ...raceRooms.map((raceRoom) => raceRoom.room)]);
  return rooms.filter(({ state }) => state === 'hosting').map(({ port }) => port);
};

export { hostedPorts };
