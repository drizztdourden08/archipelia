/* @layer core @kind logic */
import { listInstalled } from '@archipelia/catalog';
import { currentTarget } from '@archipelia/engine';
import { apVersionOfTest, createHostFactory, GG_OWNER_SECRET, hostBinding } from '@archipelia/hosts';
import { DOMAIN } from '@archipelia/model';
import type { GameSchema } from '@archipelia/model';
import type { HostLogLine } from '@archipelia/hosts';
import { createPresetStore } from '@archipelia/presets';
import { createRunStore, createServerStore, createSessionService, createTemplateStore } from '@archipelia/sessions';
import type { CorePorts } from './core-ports.type';
import { createEngineService } from './engine/create-engine-service';
import { createEngineUsage } from './engine/engine-usage';
import { createFeedStore } from '@archipelia/engine/install';
import { createRunJobs } from './runs/create-run-jobs';
import { createWatch } from './create-watch';
import { tapJobs } from './tap-jobs';
import type { JobUpdate } from '../listener/listener.type';
import { createCoreCatalog } from './create-core-catalog';
import { createCoreLobbies } from './create-core-lobbies';
import { createInstalledGames } from './create-installed-games';
import { coreSandbox } from './core-sandbox';
import { createRoomSecrets } from './room-secrets/create-room-secrets';
import { advertisedHost } from './advertised-host';
import { roomBinding } from './room-binding';
import { lobbyPasswords } from './room-secrets/lobby-passwords';
import type { NetworkMode } from '../network';
import { onlineFetch } from '../offline';

const createCore = (ports: CorePorts) => {
  const { domain, emit, log, network, environment = {} } = ports;
  const jobWatch = createWatch<JobUpdate>();
  const logWatch = createWatch<{ sessionId: string; line: HostLogLine }>();
  const job = tapJobs(ports.job, jobWatch.notify);
  const secrets = createRoomSecrets({ vault: ports.secrets, canStore: ports.canStoreSecrets ?? (() => true), log });
  const binding = hostBinding(network.automation, advertisedHost(network));
  let lobbyMode: NetworkMode = 'off';
  const lanRooms = new Set<string>();
  const sessionFiles = domain(DOMAIN.sessions);
  const games = domain(DOMAIN.games);
  const cache = domain(DOMAIN.cache);
  const engineFiles = domain(DOMAIN.engine);
  const presets = createPresetStore(domain(DOMAIN.presets));
  const templates = createTemplateStore(sessionFiles);
  const runs = createRunStore(sessionFiles, () => templates.list());
  const servers = createServerStore(domain(DOMAIN.servers));
  const usage = createEngineUsage();
  const engine = createEngineService({
    root: engineFiles.dir(), games, cache, size: (id) => engineFiles.size(id), feedStore: createFeedStore(cache),
    fetch: environment.fetch ?? onlineFetch(), target: environment.target ?? currentTarget(),
    platform: environment.platform ?? process.platform, startJob: job,
    emit: (event) => emit({ kind: 'engine', event }), sessions: () => runs.list(), inUse: usage.inUse,
  });
  const { runtime, runtimeFor } = engine;
  const sandbox = coreSandbox(environment.platform ?? process.platform, log);
  const catalog = createCoreCatalog({ ports, games, cache, engineDir: engine.engineDir, sandbox });
  const installed = () => listInstalled(games);
  const schemaOf = async (game: string): Promise<GameSchema | undefined> => (await installed()).find((record) => record.game === game)?.schema;
  const remoteApVersion = async (serverId: string) => apVersionOfTest((await servers.require(serverId)).lastTest);
  const runJobs = createRunJobs({ job, cancel: (id) => sessions.cancel(id) });
  const sessions = createSessionService({
    files: sessionFiles, presets, runs, runtime, runtimeFor, remoteApVersion, schemaOf,
    hostFor: usage.watch(createHostFactory({ runtime, secrets, servers, ...binding, ggOwnerSecret: GG_OWNER_SECRET })),
    lobbyBinding: (lobbyId) => roomBinding(lanRooms.has(lobbyId) ? 'lan' : lobbyMode, network),
    resolveSecret: (ref) => secrets.get(ref),
    emit: (event) => {
      usage.track(event);
      runJobs.onEvent(event);
      if (event.type === 'log') logWatch.notify({ sessionId: event.sessionId, line: event.line });
      lobbies.onSessionEvent(event);
      emit({ kind: 'session', event });
    },
  });
  void sessions.recover().catch((err: unknown) => log(`the core did not close the runs the last session left open: ${String(err)}`, 'error'));
  const { lobbies, watchLobbies, adminToken } = createCoreLobbies({ ports: { ...ports, secrets }, sessions: () => sessions, runtime, runtimeFor, sessionFiles, sandbox, forgetSecret: secrets.forget, installedGames: createInstalledGames({ runtime, installed: () => installed().then((records) => records.map((record) => record.game)) }) });
  const dispose = async () => {
    await catalog.sources.dispose().catch((err: unknown) => log(`the core did not remove its build folder: ${String(err)}`, 'error'));
    await sessions.stopLocal().catch((err: unknown) => log(`the core did not stop its local servers: ${String(err)}`, 'error'));
  };
  const setLobbyNetworkMode = (mode: NetworkMode) => {
    lobbyMode = mode;
  };
  const setLanRoom = (lobbyId: string, lan: boolean) => (lan ? lanRooms.add(lobbyId) : lanRooms.delete(lobbyId));
  return {
    adminToken, catalog, dispose, engine, installed, lobbies, presets, runJobs, runs, runtime, sandbox, servers, sessionFiles, sessions, setLanRoom, setLobbyNetworkMode,
    lobbyPasswords: lobbyPasswords(secrets), roomSecret: (ref: string) => secrets.get(ref), templates, watchLobbies,
    watchJobs: jobWatch.watch, watchRoomLog: logWatch.watch,
  };
};

export { createCore };
