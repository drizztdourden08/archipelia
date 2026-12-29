/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';

const hostedPorts = async ({ book }: LobbyContext): Promise<number[]> => {
  const rooms = (await book.list()).flatMap(({ room, raceRooms = [] }) => [...(room ? [room] : []), ...raceRooms.map((raceRoom) => raceRoom.room)]);
  return rooms.filter(({ state }) => state === 'hosting').map(({ port }) => port);
};

export { hostedPorts };
