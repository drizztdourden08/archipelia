/* @layer electron-main @kind types */
import type { ClientInfo } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LinkMessage, LobbyLink, SocketTransport, UploadFile } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { DataFiles, InstalledGame, WorldAttestation } from '@archipelia/model';
import type { Core } from '@archipelia/server';
import type { PlayerSources } from '@archipelia/sessions/players';
import type { JoinView } from '../../src/joins/joins.type';
import type { KnownLobbies } from '../lobbies/lobbies.type';

type JoinWorld = { module: string; worldVersion: string; sha256: string; size: number; path: string; attestation?: WorldAttestation };

type JoinYaml = { text: string; sha256: string; size: number };

type JoinRecord = JoinView & { memberId?: string; token?: string; admission?: 'pending' | 'approved'; yaml: JoinYaml; world?: JoinWorld };

type JoinDeps = {
  files: DataFiles;
  connect: (address: string) => Promise<SocketTransport>;
  readWorld: (path: string) => Promise<Uint8Array>;
  client: ClientInfo;
  engineAp: () => Promise<string | undefined>;
  emit: (view: JoinView) => void;
  now?: () => number;
  timing?: Partial<JoinTiming>;
};

type JoinTiming = { pingMs: number; idleMs: number; retryMs: number; retryMaxMs: number };

type JoinRun = {
  link: LobbyLink;
  files: DataFiles;
  current: () => JoinRecord;
  save: (patch: Partial<JoinRecord>) => Promise<JoinRecord>;
  flags: { uploaded: boolean; readySent: boolean; fetching: boolean };
};

type JoinBook = {
  list: () => Promise<JoinRecord[]>;
  get: (id: string) => Promise<JoinRecord | undefined>;
  put: (record: JoinRecord) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

type JoinContext = {
  deps: JoinDeps;
  book: JoinBook;
  live: Map<string, LobbyLink>;
  now: () => number;
  timing: JoinTiming;
  retry: (id: string) => number;
  settled: (id: string) => void;
};

type RecordDeps = {
  installed: () => Promise<InstalledGame[]>;
  presets: PlayerSources['presets'];
  worldPath: (game: InstalledGame) => Promise<string>;
  readWorld: (path: string) => Promise<Uint8Array>;
  now: number;
};

type JoinServicesDeps = { core: Core; files: DataFiles; pins: KnownLobbies; name: string; version: string; emit: (view: JoinView) => void; log: (message: string) => void };

type JoinHandlers = { [Type in LinkMessage['type']]?: (run: JoinRun, message: Extract<LinkMessage, { type: Type }>) => Promise<unknown> };

export type { JoinContext, JoinDeps, JoinHandlers, JoinRecord, JoinRun, JoinServicesDeps, JoinTiming, RecordDeps, JoinWorld, LinkMessage, LobbyLink, UploadFile };
