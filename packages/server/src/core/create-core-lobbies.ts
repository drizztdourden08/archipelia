/* @layer core @kind logic */
import { hostBinding } from '@archipelia/hosts';
import type { Lobby, SessionTemplate } from '@archipelia/model';
import { DOMAIN } from '@archipelia/model';
import type { LobbyRun } from '@archipelia/sessions';
import { sessionEngineOf } from '@archipelia/sessions';
import { createAccessStore } from '../lobby/access/create-access-store';
import { createLobbyService } from '../lobby/create-lobby-service';
import { createHostTools } from '../lobby/host-tools/create-host-tools';
import { buildOverlay } from '../lobby/overlay/build-overlay';
import { lobbyEngine } from '../lobby/overlay/lobby-engine';
import { createLobbyStore } from '../lobby/store/create-lobby-store';
import { createLobbyTrust } from '../lobby/trust/create-lobby-trust';
import { readApworldFile } from '../lobby/worlds/read-apworld-file';
import { readWorldFiles } from '../lobby/worlds/read-world-files';
import { adminToken } from '../listener/admin/admin-token';
import type { CoreLobbyDeps } from './core-lobbies.type';
import { SERVER_VERSION } from './core-lobbies.constants';

const createCoreLobbies = ({ ports, sessions, runtime, runtimeFor, sessionFiles, sandbox, installedGames, forgetSecret }: CoreLobbyDeps) => {
  const watchers = new Set<(lobby: Lobby) => void>();
  const runOf = (template: SessionTemplate, lobby: LobbyRun) => {
    const run = () => sessions().run(template, undefined, lobby);
    return ports.lobbyRun ? ports.lobbyRun(template, lobby, { output: sessionFiles, report: (event) => lobbies.onSessionEvent(event), run }) : run();
  };
  const hosting = {
    trust: createLobbyTrust(ports.domain(DOMAIN.cache)),
    hostTools: createHostTools({ files: ports.domain(DOMAIN.hostTools), log: (message) => ports.log(message, 'info') }),
  };
  const lobbies = createLobbyService({
    store: createLobbyStore(ports.domain(DOMAIN.lobbies)),
    access: createAccessStore(ports.domain(DOMAIN.server)),
    ...hosting,
    runner: { run: runOf, stop: (id) => sessions().stop(id), resume: (id) => sessions().resume(id), dropPassword: (id, ref) => sessions().dropRoomPassword(id, ref), command: (id, line) => sessions().command(id, line), running: (id) => sessions().running(id), release: (id) => sessions().trackerClose(id), runtimeFor, output: sessionFiles },
    overlay: buildOverlay,
    sandbox,
    secrets: ports.secrets,
    ...(forgetSecret ? { forgetSecret } : {}),
    installedGames,
    worlds: readWorldFiles(ports.domain(DOMAIN.worlds)),
    apworldFile: readApworldFile(runtime),
    roomProbeHost: hostBinding(ports.network.automation, ports.network.lanHost).bindHost,
    activeEngine: () => runtime().then(sessionEngineOf, () => undefined),
    serverVersion: ports.environment?.version ?? SERVER_VERSION,
    ...(ports.network.publicHost ? { publicHost: ports.network.publicHost } : {}),
    log: (message) => ports.log(message, 'warn'),
    emit: (lobby) => {
      ports.emit({ kind: 'lobby', lobby });
      for (const watcher of watchers) watcher(lobby);
    },
  });
  const watchLobbies = (watcher: (lobby: Lobby) => void) => {
    watchers.add(watcher);
    return () => {
      watchers.delete(watcher);
    };
  };
  return { lobbies, lobbyEngine: lobbyEngine(ports.domain(DOMAIN.lobbies), hosting), watchLobbies, adminToken: adminToken(ports.domain(DOMAIN.server), ports.log) };
};

export { createCoreLobbies };
