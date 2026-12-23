/* @layer electron-main @kind logic */
import { BrowserWindow, webContents } from 'electron';
import { emit } from '@drizztdourden08/brock-electron/main';
import type { LiveRoomSnapshot } from '@archipelia/sessions/live-room';
import { APP_CHANNELS } from '../../src/ipc/contract.constants';

const sendToHolder = (holder: number, snapshot: LiveRoomSnapshot) => {
  const contents = webContents.fromId(holder);
  const win = contents ? BrowserWindow.fromWebContents(contents) : null;
  if (win) emit(win, APP_CHANNELS.onLiveRoomEvent, snapshot);
};

export { sendToHolder };
