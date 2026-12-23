/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { assertSafeName } from '@drizztdourden08/brock-core/storage';
import type { WebContents } from 'electron';
import { APP_CHANNELS } from '../../src/ipc/contract.constants';

const liveRoomHandlers: HandlerGroup = {
  id: 'archipelia-live-room',
  register: (ctx) => {
    const { liveRoom } = ctx.services;
    const followed = new WeakSet<WebContents>();
    const follow = (sender: WebContents) => {
      if (followed.has(sender)) return;
      followed.add(sender);
      const { id } = sender;
      const release = () => liveRoom.releaseHolder(id);
      sender.on('did-navigate', release);
      sender.once('destroyed', release);
    };
    ctx.handle(APP_CHANNELS.liveRoomWatch, (event, sessionId) => {
      follow(event.sender);
      return liveRoom.watch(assertSafeName(sessionId, 'session id'), event.sender.id);
    });
    ctx.handle(APP_CHANNELS.liveRoomUnwatch, (event, sessionId) => liveRoom.unwatch(assertSafeName(sessionId, 'session id'), event.sender.id));
    ctx.handle(APP_CHANNELS.liveRoomRetry, (_event, sessionId) => liveRoom.retry(assertSafeName(sessionId, 'session id')));
    ctx.handle(APP_CHANNELS.liveRoomGivePassword, (_event, sessionId, password) => liveRoom.givePassword(assertSafeName(sessionId, 'session id'), String(password)));
  },
};

export { liveRoomHandlers };
