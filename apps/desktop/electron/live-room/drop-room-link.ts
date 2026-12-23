/* @layer electron-main @kind logic */
import type { RoomWatchContext } from './live-room.type';

const dropRoomLink = ({ link, timer }: RoomWatchContext) => {
  link.generation += 1;
  timer.stop();
  link.client?.socket.disconnect();
  link.client = null;
  link.counters.forEach((room) => room.socket.disconnect());
  link.counters = [];
};

export { dropRoomLink };
