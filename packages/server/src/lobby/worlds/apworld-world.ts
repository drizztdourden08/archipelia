/* @layer core @kind logic */
import type { ApworldRef, ArchipeliaWorld } from '@drizztdourden08/archipelia-lobby-protocol';
import { apworldOptions, withApworldOptions } from '@drizztdourden08/archipelia-lobby-protocol';
import { isRecord } from '@archipelia/model';
import type { LobbyServiceDeps } from '../lobby-service.type';
import { APWORLD_MANIFEST, APWORLD_OPTIONS } from './worlds.constants';

const readJson = async ({ apworldFile }: Pick<LobbyServiceDeps, 'apworldFile'>, folder: string, file: string): Promise<unknown> => {
  const bytes = await apworldFile?.(folder, file);
  if (!bytes) return null;
  try {
    return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
  } catch {
    return null;
  }
};

const optionsOf = async (deps: Pick<LobbyServiceDeps, 'apworldFile'>, { folder, version }: ApworldRef) => {
  const manifest = await readJson(deps, folder, APWORLD_MANIFEST);
  if (!isRecord(manifest) || manifest.world_version !== version) return null;
  return apworldOptions(await readJson(deps, folder, APWORLD_OPTIONS));
};

const apworldWorld = async (deps: Pick<LobbyServiceDeps, 'apworldFile' | 'log'>, world: ArchipeliaWorld): Promise<ArchipeliaWorld | null> => {
  if (!world.apworld) return world;
  const options = await optionsOf(deps, world.apworld);
  if (options) return withApworldOptions(world, options);
  deps.log(`the options of the apworld ${world.apworld.folder} ${world.apworld.version} are not installed`);
  return null;
};

export { apworldWorld };
