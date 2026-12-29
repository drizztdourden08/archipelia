/* @layer testing @kind types */
import type { AccessSettings } from '../../access/access.type';
import type { PlayClientMessage, PlayServerMessage } from '../../messages/play-message.type';
import type { MemberRemove, Progress, RaceBegin, RaceCancel, RaceEnd, RaceLate } from '../../messages/race.type';
import type { GameRef, LobbySetup } from '../../messages/setup.type';
import type { Transport } from '../../node/transport/transport.type';
import type { IdentityState } from '../../protocol/proof.type';
import type { LobbyKind, RacerState, SelfRoomPhase, StandingsVisibility } from '../../protocol/play.type';

type RaceServerOptions = { access?: AccessSettings; now?: () => number; timeoutMs?: number };

type RaceMember = {
  id: string;
  displayName: string;
  client: { name: string; version: string };
  host: boolean;
  buildCode: string;
  game?: GameRef;
  transport: Transport;
  identity: IdentityState;
  publicKey?: string;
  nonce?: string;
  counter: number;
  state: RacerState;
  progress?: Progress;
  timeMs?: number;
  runHash?: string;
  reportedAt?: number;
  arrivedAt?: number;
};

type RaceLobby = {
  code: string;
  joinToken: string;
  hostToken: string;
  name: string;
  kind: LobbyKind;
  setup: LobbySetup;
  phase: SelfRoomPhase;
  lateJoin: boolean;
  visibility: StandingsVisibility;
  startAt?: number;
  timer?: ReturnType<typeof setTimeout>;
  members: RaceMember[];
  rev: number;
};

type RaceWorld = { lobbies: RaceLobby[]; access: AccessSettings; now: () => number; serial: number };

type RaceLink = { world: RaceWorld; transport: Transport; address: string; lobby?: RaceLobby; member?: RaceMember };

type RaceClient = {
  send: (message: PlayClientMessage) => void;
  next: <T extends PlayServerMessage['type']>(type: T) => Promise<Extract<PlayServerMessage, { type: T }>>;
  close: () => void;
};

type HostTool = RaceBegin | RaceCancel | RaceEnd | RaceLate | MemberRemove;

type RaceServer = {
  attach: (transport: Transport, address?: string) => void;
  connect: (address?: string) => RaceClient;
  lobbies: () => RaceLobby[];
};

export type { HostTool, RaceClient, RaceLink, RaceLobby, RaceMember, RaceServer, RaceServerOptions, RaceWorld };
