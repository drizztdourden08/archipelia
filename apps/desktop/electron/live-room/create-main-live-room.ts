/* @layer electron-main @kind logic */
import { app } from 'electron';
import { Client } from 'archipelago.js';
import { createLiveRoomService } from './create-live-room-service';
import type { LiveRoomDeps } from './live-room.type';
import { sendToHolder } from './send-to-holder';

const createMainLiveRoom = (deps: Pick<LiveRoomDeps, 'runOf' | 'passwordOf' | 'log'>) => {
  const liveRoom = createLiveRoomService({ ...deps, emit: sendToHolder, createClient: () => new Client() });
  app.once('will-quit', liveRoom.closeAll);
  return liveRoom;
};

export { createMainLiveRoom };
