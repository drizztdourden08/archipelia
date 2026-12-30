/* @layer core @kind types */
import type { createCatalogService } from '@archipelia/catalog';
import type { HostLogLine } from '@archipelia/hosts';
import type { DataFiles, EngineChoice, EngineOverview, InstalledGame, Lobby } from '@archipelia/model';
import type { RateLimiter } from '../lobby/link/link.type';
import type { LobbyService } from '../lobby/lobby-service-api.type';
import type { HomeDeps } from './home/home.type';
import type { SandboxMode } from '../sandbox/sandbox.type';

type RequestHead = { method: string; path: string; headers: Record<string, string>; raw: string };

type Peer = { address: string; secure: boolean };

type ListenerTls = { key: string | Buffer; cert: string | Buffer; homeOnly?: boolean };

type JobUpdate = { jobId: string; stage: string; message: string; progress?: number };

type EngineOutcome = { outcome: string; error?: string | undefined };

type AdminTools = {
  engine: {
    overview: () => Promise<EngineOverview>;
    install: (choice: EngineChoice) => Promise<EngineOutcome>;
    switchTo: (id: string) => Promise<EngineOverview>;
    remove: (id: string) => Promise<EngineOverview>;
  };
  catalog: Pick<ReturnType<typeof createCatalogService>, 'install' | 'packages' | 'read' | 'remove'> & Partial<Pick<ReturnType<typeof createCatalogService>, 'official'>>;
  installed: () => Promise<InstalledGame[]>;
  watchJobs: (listener: (update: JobUpdate) => void) => () => void;
  roomLog: {
    lines: (sessionId: string) => Promise<HostLogLine[]>;
    watch: (listener: (sessionId: string, line: HostLogLine) => void) => () => void;
  };
};

type AdminDeps = {
  tools: AdminTools;
  service: LobbyService;
  token: () => Promise<string>;
  watch: (listener: (lobby: Lobby) => void) => () => void;
  info: () => Record<string, unknown>;
  sandbox: SandboxMode;
  engines: () => Promise<unknown>;
  files: DataFiles;
};

type AcceptDeps = { admin: AdminDeps; limiter: RateLimiter; log: (message: string) => void; upgraded: () => void; home?: HomeDeps };

type AdminConnectionDeps = AdminDeps & { limiter: RateLimiter; homeOnly?: boolean };

type ListenerOptions = {
  service: LobbyService;
  admin: Omit<AdminDeps, 'service' | 'info' | 'sandbox' | 'tools'> & { tools?: AdminTools };
  host: string;
  port: number;
  serverVersion: string;
  sandbox?: SandboxMode;
  tls?: ListenerTls;
  log?: (message: string) => void;
  upgradeTimeoutMs?: number;
  homeRounds?: number;
  onHomeProof?: (code: string) => void;
};

type RunningListener = { host: string; port: number; secure: boolean; homeOnly?: boolean; stop: () => Promise<void> };

export type { AcceptDeps, AdminConnectionDeps, AdminDeps, AdminTools, JobUpdate, ListenerOptions, ListenerTls, Peer, RequestHead, RunningListener };
