/* @layer renderer-app @kind types */
import type { AdminLobby, SessionEngine, SlotOrigin, SlotState } from '@archipelia/model';
import type { AccessMode } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ReachStatus } from '@archipelia/server';
import type { LanServer, NetworkMode } from '@archipelia/server/network';
import type { LOBBY_REQUESTS } from './lobbies.constants';

type LobbyServerOptions = { mode: NetworkMode; publicLookup: boolean; lanConsent?: boolean };

type LobbyServerState = 'starting' | 'listening' | 'failed';

type RoomPasswordKeeping = 'vault' | 'memory';

type LobbyServerStatus = {
  state: LobbyServerState;
  error?: string;
  options: LobbyServerOptions;
  automation: boolean;
  roomPasswords: RoomPasswordKeeping;
  lanAddress: string;
  port?: number;
  secure?: boolean;
  homeOnly?: boolean;
  serverId?: string;
  reach?: ReachStatus;
};

type LobbyAccess = { mode: AccessMode; passwordSet: boolean };

type LobbyAccessPatch = { mode: AccessMode; password?: string };

type ServerInfo = { name: string; version: string; port: number; sandbox: string; tls: boolean; homeOnly?: boolean };

type LobbyServerView = { info: ServerInfo; engine?: SessionEngine };

type SessionReach = 'local' | 'lan' | 'gg' | 'ssh' | 'archipelia';

type PendingClose = { templateId: string; serverId: string; lobbyId: string };

type LobbyRequestType = (typeof LOBBY_REQUESTS)[number];

type LobbyRequest = { type: LobbyRequestType; params: Record<string, unknown> };

type LobbyEvent = { serverId: string; lobby: AdminLobby };

type LanEntry = LanServer & { self: boolean };

type LobbyServerTest = { ok: boolean; message: string; certSha256?: string; info?: ServerInfo };

type LobbyReviewPlay = { code: string; name: string; ap: string };

type LobbyReviewHost = { id: number; action: string; world?: string };

type ServerPlace = { local: boolean; label: string; address: string | null; where: string };

type UntrustedCertificate = { kind: 'untrusted-certificate'; host: string; port: number; sha256: string };

type LobbyProbe = {
  ok: boolean;
  untrusted?: UntrustedCertificate;
  message: string;
  name?: string;
  ap?: string;
  phase?: string;
  joinable?: boolean;
  admission?: string;
  allowUnlisted?: boolean;
  games?: string[];
};

type EntryStatus = { tone: 'success' | 'danger' | 'neutral'; text: string };

type SeatLeftOut = { player: string; seat: string; state: SlotState; reason: string };

type HostPlayerSlot = { name: string; game: string; yaml: string; worldVersion: string; origin?: SlotOrigin };

export type {
  EntryStatus, HostPlayerSlot, LanEntry, LobbyAccess, LobbyAccessPatch, LobbyEvent, LobbyProbe, LobbyRequest, LobbyReviewHost, LobbyReviewPlay, LobbyServerOptions, LobbyServerState,
  LobbyServerStatus, LobbyServerTest, LobbyServerView, PendingClose, SeatLeftOut, ServerInfo, ServerPlace, SessionReach, UntrustedCertificate,
};
