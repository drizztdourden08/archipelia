/* @layer renderer-app @kind logic */
import { toast } from '@drizztdourden08/brock-react';
import type { CatalogEntry, InstalledGame } from '@archipelia/model';
import { toastLabel } from './release-label';

const toastInstalled = (game: InstalledGame, entry?: CatalogEntry): void => {
  toast(`Installed ${game.game} ${toastLabel(game, entry)}`, { variant: 'success' });
  if (game.trust?.state === 'unverified') toast(`${game.game}: ${game.trust.detail}`, { variant: 'warning' });
};

export { toastInstalled };
