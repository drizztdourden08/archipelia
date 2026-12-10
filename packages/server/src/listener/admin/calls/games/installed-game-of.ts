/* @layer core @kind logic */
import type { InstalledGame } from '@archipelia/model';
import type { AdminDeps } from '../../../listener.type';

const installedGameOf = async (deps: AdminDeps, name: string): Promise<InstalledGame> => {
  const found = (await deps.tools.installed()).find((game) => game.game === name || game.apworld === name);
  if (!found) throw new Error(`${name} is not installed`);
  return found;
};

export { installedGameOf };
