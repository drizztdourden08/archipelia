/* @layer renderer-app @kind logic */
import type { CatalogEntry, InstalledGame } from '@archipelia/model';
import { installedLabel } from './release-label';
import { tagLabel } from './tag-label';

const toastLabel = (installed: InstalledGame, entry?: CatalogEntry): string => {
  if (entry) return installedLabel(entry, installed);
  return installed.release?.tag ? tagLabel(installed.release.tag) : installed.version;
};

export { toastLabel };
