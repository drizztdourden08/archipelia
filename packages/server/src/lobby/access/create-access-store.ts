/* @layer core @kind logic */
import { DEFAULT_ACCESS_SETTINGS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { DataFiles } from '@archipelia/model';
import { ACCESS_FILE } from './access.constants';
import type { AccessStore, StoredAccess } from './access.type';

const unsaved = (): StoredAccess => ({ mode: DEFAULT_ACCESS_SETTINGS.mode, allow: [], deny: [] });

const createAccessStore = (files: DataFiles): AccessStore => ({
  read: () => files.readJson<StoredAccess>(ACCESS_FILE, unsaved()),
  write: (access) => files.writeJson(ACCESS_FILE, access),
});

export { createAccessStore };
