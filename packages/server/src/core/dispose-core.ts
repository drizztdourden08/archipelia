/* @layer core @kind logic */
import type { SessionService } from '@archipelia/sessions';
import type { CorePorts } from './core-ports.type';
import type { createCoreCatalog } from './create-core-catalog';

const disposeCore = (catalog: ReturnType<typeof createCoreCatalog>, sessions: SessionService, log: CorePorts['log']) => async () => {
  await catalog.sources.dispose().catch((err: unknown) => log(`the core did not remove its build folder: ${String(err)}`, 'error'));
  await sessions.stopLocal().catch((err: unknown) => log(`the core did not stop its local servers: ${String(err)}`, 'error'));
};

export { disposeCore };
