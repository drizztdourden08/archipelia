/* @layer core @kind logic */
import type { LobbyOpen, LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { fitSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { Outcome } from '../lobby-service.type';
import { apworldWorld } from './apworld-world';
import { installedWorld } from './installed-world';
import { noApworld } from './no-apworld';
import { NO_WORLD } from './worlds.constants';

const worldSetup = async ({ deps }: LobbyContext, { lobby, setup }: LobbyOpen): Promise<Outcome<LobbySetup>> => {
  const kind = { play: lobby.play, room: lobby.room };
  const world = await installedWorld(deps, setup.game.id);
  if (world) {
    const resolved = await apworldWorld(deps, world);
    if (!resolved && world.apworld && kind.play === 'race' && kind.room === 'archipelago') return { ok: false, failure: noApworld(world.apworld) };
    const fit = fitSetup(resolved ?? world, kind, setup);
    return fit.ok ? { ok: true, value: fit.setup } : fit;
  }
  if (kind.play === 'race' && kind.room === 'archipelago') return { ok: false, failure: NO_WORLD };
  return { ok: true, value: setup };
};

export { worldSetup };
