/* @layer core @kind logic */
import { DEFAULT_ACCESS_SETTINGS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { AccessStore, StoredAccess } from './access.type';

const memoryAccessStore = (): AccessStore => {
  let held: StoredAccess = { mode: DEFAULT_ACCESS_SETTINGS.mode, allow: [], deny: [] };
  return {
    read: () => Promise.resolve(held),
    write: (access) => {
      held = access;
      return Promise.resolve();
    },
  };
};

export { memoryAccessStore };
