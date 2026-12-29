/* @layer core @kind types */
import type { SecretStore } from '@archipelia/hosts';
import type { Failure, PlayServerMessage, ServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { DataFiles, EngineRuntime, Lobby, LobbyBuildRule, LobbyKindChoice, LobbyOptions, LobbySetupRecord, LobbySource, Session, SessionEngine, SessionTemplate, SlotOrigin } from '@archipelia/model';
import type { LobbyRun } from '@archipelia/sessions';
import type { ProofVerdict, Registry, RegistryClient, WorldVerdict } from '@archipelia/trust';
import type { AccessStore } from './access/access.type';
import type { SandboxRunner } from '../sandbox/sandbox.type';
import type { EnsureHostTools } from './host-tools/host-tools.type';

type LobbyStore = {
  load: () => Promise<Lobby[]>;
  save: (lobby: Lobby) => Promise<void>;
  hasFile: (lobbyId: string, sha256: string) => Promise<boolean>;
  readFile: (lobbyId: string, sha256: string) => Promise<Uint8Array | null>;
  writeFile: (lobbyId: string, sha256: string, bytes: Uint8Array) => Promise<void>;
  removeFile: (lobbyId: string, sha256: string) => Promise<void>;
  listFiles: (lobbyId: string) => Promise<string[]>;
  removeDir: (lobbyId: string, name: string) => Promise<void>;
  dir: (lobbyId: string) => string;
};

type LobbyTrust = {
  registry: () => Promise<Registry>;
  verifyProof: (sha256: string, bundle: unknown, client: RegistryClient) => Promise<ProofVerdict>;
  verifyWorld: (bytes: Uint8Array, bundle: unknown, client: RegistryClient) => Promise<WorldVerdict>;
};

type LobbyRunner = {
  run: (template: SessionTemplate, lobby: LobbyRun) => Promise<Session>;
  stop: (sessionId: string) => Promise<unknown>;
  resume: (sessionId: string) => Promise<Session>;
  dropPassword?: (sessionId: string, passwordRef: string) => Promise<void>;
  command: (sessionId: string, line: string) => Promise<unknown>;
  running: (sessionId: string) => boolean;
  release?: (sessionId: string) => Promise<void>;
  runtimeFor: (engine: SessionEngine) => Promise<EngineRuntime | undefined>;
  output: DataFiles;
};

type OverlayWorld = { module: string; sha256: string; bytes: Uint8Array };

type OverlayInput = { lobbyId: string; dir: string; runtime: EngineRuntime; worlds: OverlayWorld[] };

type HostToolSource = { trust: Pick<LobbyTrust, 'registry'>; hostTools: EnsureHostTools };

type LobbyServiceDeps = {
  store: LobbyStore;
  trust: LobbyTrust;
  runner: LobbyRunner;
  overlay: (input: OverlayInput) => Promise<EngineRuntime>;
  hostTools: EnsureHostTools;
  sandbox: () => Promise<SandboxRunner>;
  secrets: SecretStore;
  forgetSecret?: (name: string) => Promise<void>;
  activeEngine: () => Promise<SessionEngine | undefined>;
  installedGames?: () => Promise<string[] | undefined>;
  worlds?: () => Promise<unknown[]>;
  apworldFile?: (folder: string, file: string) => Promise<Uint8Array | null>;
  serverVersion: string;
  publicHost?: string;
  roomProbeHost?: string;
  log: (message: string) => void;
  emit: (lobby: Lobby) => void;
  now?: () => number;
  newCode?: () => string;
  access?: AccessStore;
};

type LobbyMessage = ServerMessage | PlayServerMessage;

type LobbyLink = { send: (message: LobbyMessage) => void; close: (code: number) => void; drain?: () => Promise<unknown>; reachedHost?: string };

type MemberRef = { lobbyId: string; memberId: string };

type Outcome<T = undefined> = { ok: true; value: T } | { ok: false; failure: Failure };

type HostSlotInput = { name: string; game: string; yaml: string; worldVersion: string; origin?: SlotOrigin };

type HostMemberInput = { displayName: string; slots: HostSlotInput[] };

type CreateLobbyInput = { name: string; engine?: SessionEngine; options?: Partial<LobbyOptions>; locked?: boolean; source?: LobbySource; seats?: string[]; openSeats?: number; kind?: LobbyKindChoice; setup?: LobbySetupRecord; builds?: LobbyBuildRule; hostTokenHash?: string };

type LobbyPatch = { name?: string; options?: Partial<LobbyOptions>; source?: LobbySource; seats?: string[]; openSeats?: number };

export type { HostToolSource,
  CreateLobbyInput, HostMemberInput, HostSlotInput, LobbyLink, LobbyMessage, LobbyPatch, LobbyServiceDeps, LobbyStore, LobbyTrust,
  MemberRef, Outcome, OverlayInput, OverlayWorld,
};
