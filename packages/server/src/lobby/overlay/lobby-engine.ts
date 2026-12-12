/* @layer core @kind logic */
import type { DataFiles, EngineRuntime, Lobby } from '@archipelia/model';
import type { LobbyEngine } from '@archipelia/sessions';
import type { HostToolSource } from '../lobby-service.type';
import { LOBBY_FILE } from '../lobby.constants';
import { hostOptionsOf } from '../start/host-options-of';
import { lobbyHostTools } from '../start/lobby-host-tools';
import { participants } from '../start/participants';
import { findOverlay } from './find-overlay';

const lobbyEngine = (files: DataFiles, deps: HostToolSource) => async (lobbyId: string, engine: EngineRuntime): Promise<LobbyEngine | undefined> => {
  const lobby = await files.readJson<Lobby | null>(`${lobbyId}/${LOBBY_FILE}`, null);
  const runtime = lobby ? await findOverlay(files, lobby, engine) : undefined;
  if (!lobby || !runtime) return undefined;
  return { runtime, hostOptions: hostOptionsOf(await lobbyHostTools(deps, participants(lobby))) };
};

export { lobbyEngine };
