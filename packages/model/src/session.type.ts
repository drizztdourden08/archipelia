/* @layer core @kind types */
import type { LobbyAdmission, TrustLevel } from './lobby.type';
import type { OptionValue } from './options.type';

type ReleaseMode = 'disabled' | 'enabled' | 'auto' | 'auto-enabled' | 'goal';
type RemainingMode = 'disabled' | 'enabled' | 'goal';

type SpoilerLevel = 0 | 1 | 2 | 3;

type HostTarget =
  | { kind: 'local'; port: number }
  | { kind: 'archipelago-gg'; baseUrl?: string }
  | { kind: 'remote'; serverId: string };

type PlayerSource =
  | { kind: 'preset'; presetId: string; overrides: Record<string, OptionValue> }
  | { kind: 'yaml'; fileName: string; yaml: string };

type SetPlayer = {
  kind: 'set';
  slot: number;
  name: string;
  game: string;
  source: PlayerSource;
};

type DirectPlayer = {
  kind: 'direct';
  slot: number;
};

type SessionPlayer = DirectPlayer | SetPlayer;

type LegacyPlayer = {
  kind?: undefined;
  slot: number;
  name?: string;
  game?: string;
  source?: PlayerSource;
  direct?: boolean;
};

type StoredPlayer = SessionPlayer | LegacyPlayer;

type GeneratorSettings = { spoiler: SpoilerLevel; race: boolean; progressionBalancing: boolean; seed?: number };

type ServerSettings = {
  passwordRef?: string;
  hintCost: number;
  releaseMode: ReleaseMode;
  collectMode: ReleaseMode;
  remainingMode: RemainingMode;
  autoShutdownMinutes: number;
};

type DirectConnection = {
  admission: LobbyAdmission;
  allowUnlisted: boolean;
  allowedGames: string[];
  listed?: boolean;
};

type SessionLobby = {
  serverId: string;
  lobbyId?: string;
};

type StoredDirect = Omit<DirectConnection, 'allowedGames'> & { allowedGames?: string[] } & Partial<SessionLobby>;

type SessionTemplate = {
  id: string;
  name: string;
  players: SessionPlayer[];
  generator: GeneratorSettings;
  server: ServerSettings;
  host: HostTarget;
  lan?: boolean;
  lobby?: SessionLobby;
  direct?: DirectConnection;
  updatedAt: number;
};

type StoredTemplate = Omit<SessionTemplate, 'direct' | 'players'> & { direct?: StoredDirect; players: StoredPlayer[] };

type SessionStatus = 'draft' | 'generating' | 'starting' | 'hosting' | 'stopped' | 'failed';

type SessionOutput = { zip: string; files: string[]; spoiler?: string; generateLog: string };

type Endpoint = { host: string; port: number; roomUrl?: string };

type SessionEngine = { id: string; ap: string; python: string };

type SessionWorld = { game: string; sha256: string };

type PlayerOrigin = 'saved' | 'added' | 'joined';

type RunOverride = { field: string; label: string; from: string; to: string };

type RunSourceMatch = 'recorded' | 'name' | 'unknown';

type RunSource = { sessionId?: string; sessionName: string; overrides: RunOverride[]; match: RunSourceMatch };

type RunMember = { displayName: string; client?: string; trust: TrustLevel };

type RunPlayer = { slot: number; name: string; game: string; origin?: PlayerOrigin; member?: RunMember };

type SlotEndStatus = 'goal' | 'playing' | 'connected' | 'never';

type RunSlotEnd = {
  slot: number;
  status: SlotEndStatus;
  checked: number;
  total?: number;
  goalAt?: number;
  goalAfterMs?: number;
  firstSeenAt?: number;
  lastSeenAt?: number;
};

type RunEndReason = 'stopped' | 'server exited' | 'recovered';

type RunEnd = {
  version: 1;
  reason?: RunEndReason;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  finished: number;
  slots: RunSlotEnd[];
};

type Session = {
  id: string;
  templateId?: string;
  source?: RunSource;
  players?: RunPlayer[];
  snapshot: SessionTemplate;
  status: SessionStatus;
  createdAt: number;
  hostingSince?: number;
  engine?: SessionEngine;
  lobbyId?: string;
  worlds?: SessionWorld[];
  seed?: string;
  output?: SessionOutput;
  endpoint?: Endpoint;
  serverLog?: string;
  end?: RunEnd;
  error?: string;
};

type StoredRun = Omit<Session, 'snapshot'> & { snapshot: StoredTemplate };

export type {
  DirectConnection, DirectPlayer, Endpoint, GeneratorSettings, HostTarget, LegacyPlayer, PlayerOrigin, PlayerSource, ReleaseMode, RemainingMode, RunMember, RunOverride, RunEnd, RunEndReason, RunPlayer,
  RunSlotEnd, RunSource, RunSourceMatch, ServerSettings, Session, SessionEngine, SessionLobby, SessionOutput, SessionPlayer, SessionStatus, SessionTemplate,
  SessionWorld, SetPlayer, SlotEndStatus, SpoilerLevel, StoredPlayer, StoredRun, StoredTemplate,
};
