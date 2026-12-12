/* @layer core @kind logic */
import { join } from 'node:path';
import type { DataFiles, EngineRuntime, Lobby } from '@archipelia/model';
import { LOBBY_FILE, OVERLAY_DIR } from '../lobby.constants';
import { AP_DIR } from './overlay.constants';
import { overlayRuntime } from './overlay-runtime';

const findOverlay = async (files: DataFiles, lobbyId: string, engine: EngineRuntime): Promise<EngineRuntime | undefined> => {
  const lobby = await files.readJson<Lobby | null>(`${lobbyId}/${LOBBY_FILE}`, null);
  if (!lobby || lobby.worlds.some((world) => world.trust.level === 'unlisted')) return undefined;
  if (!(await files.exists(`${lobbyId}/${OVERLAY_DIR}/${AP_DIR}`))) return undefined;
  return overlayRuntime(engine, join(files.path(lobbyId), OVERLAY_DIR));
};

export { findOverlay };
