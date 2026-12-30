/* @layer core @kind logic */
import type { Lobby, LobbyRoom } from '@archipelia/model';
import { RACE_ROOM_PHASES } from './race-rooms.constants';
import type { RoomPortContext } from './race-rooms.type';

const liveRooms = ({ phase, room, raceRooms = [] }: Lobby): LobbyRoom[] => {
  if (phase === 'hosting') return room ? [room] : [];
  return RACE_ROOM_PHASES.includes(phase) ? raceRooms.map((raceRoom) => raceRoom.room) : [];
};

const localRoomPorts = async ({ book }: Pick<RoomPortContext, 'book'>): Promise<number[]> => {
  const local = (await book.list()).filter(({ options }) => options.room.kind === 'local');
  return local.flatMap(liveRooms).filter(({ state }) => state === 'hosting').map(({ port }) => port);
};

export { localRoomPorts };
