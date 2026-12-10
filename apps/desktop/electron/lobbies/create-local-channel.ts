/* @layer electron-main @kind logic */
import type { AdminDeps } from '@archipelia/server';
import { adminHandlers, adminView, createAdminSession } from '@archipelia/server';
import type { AdminChannel } from './lobbies.type';

const createLocalChannel = (deps: AdminDeps): AdminChannel => {
  const session = createAdminSession(() => undefined);
  return {
    call: async (type, params = {}) => {
      const handler = adminHandlers[type];
      if (!handler) throw new Error(`The request ${type} is not known.`);
      return handler(deps, { ...params, type }, session);
    },
    watch: (listener) =>
      deps.watch((lobby) => {
        const view = adminView(deps.sandbox, lobby);
        if (view) listener(view);
      }),
    close: () => session.close(),
    alive: () => true,
  };
};

export { createLocalChannel };
