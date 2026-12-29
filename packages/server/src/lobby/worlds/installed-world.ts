/* @layer core @kind logic */
import type { ArchipeliaWorld } from '@drizztdourden08/archipelia-lobby-protocol';
import { checkWorld } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyServiceDeps } from '../lobby-service.type';

const installedWorld = async ({ worlds, log }: Pick<LobbyServiceDeps, 'worlds' | 'log'>, gameId: string): Promise<ArchipeliaWorld | undefined> => {
  const checked = ((await worlds?.()) ?? []).map(checkWorld);
  for (const check of checked) {
    if (!check.ok) log(`an installed Archipelia world is refused: ${check.problems.map(({ path, message }) => `${path} ${message}`).join('; ')}`);
  }
  return checked.flatMap((check) => (check.ok && check.world.game.id === gameId ? [check.world] : []))[0];
};

export { installedWorld };
