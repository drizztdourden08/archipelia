/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { assertSafeName } from '@drizztdourden08/brock-core/storage';
import { APP_CHANNELS } from '../../src/ipc/contract.constants';

const automationHandlers: HandlerGroup = {
  id: 'archipelia-automation',
  register: (ctx) => {
    if (!ctx.flags.isAutomationLaunch()) return;
    const { roomSecret, runs } = ctx.services;
    ctx.handle(APP_CHANNELS.automationRoomPassword, async (_event, id) => {
      const ref = (await runs.get(assertSafeName(id, 'session id')))?.snapshot.server.passwordRef;
      return ref ? (await roomSecret(ref)) ?? null : null;
    });
  },
};

export { automationHandlers };
