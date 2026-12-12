/* @layer core @kind logic */
import { join } from 'node:path';
import type { DataFiles, EngineRuntime, Lobby } from '@archipelia/model';
import { OVERLAY_DIR } from '../lobby.constants';
import { AP_DIR } from './overlay.constants';
import { overlayRuntime } from './overlay-runtime';

const findOverlay = async (files: DataFiles, lobby: Lobby, engine: EngineRuntime): Promise<EngineRuntime | undefined> => {
  if (lobby.worlds.some((world) => world.trust.level === 'unlisted')) return undefined;
  if (!(await files.exists(`${lobby.id}/${OVERLAY_DIR}/${AP_DIR}`))) return undefined;
  return overlayRuntime(engine, join(files.path(lobby.id), OVERLAY_DIR));
};

export { findOverlay };
