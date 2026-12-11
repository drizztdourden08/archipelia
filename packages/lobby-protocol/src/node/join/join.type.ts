/* @layer protocol @kind types */
import type { ServerTarget } from '../../admin/admin.type';
import type { ClientInfo } from '../../messages/hello.type';
import type { ProtocolMessage } from '../../messages/message.type';
import type { LobbyStarted } from '../../messages/server.type';
import type { SocketTransport } from '../transport/transport.type';

type LinkMessage = ProtocolMessage;

type Waiter = { re?: number; match: (message: LinkMessage) => boolean; resolve: (message: LinkMessage) => void; reject: (error: Error) => void };

type LobbyLink = {
  send: (message: Record<string, unknown>) => void;
  request: (message: Record<string, unknown>) => Promise<LinkMessage>;
  stream: (message: Record<string, unknown>, isEnd: (message: LinkMessage) => boolean, accept: (part: LinkMessage) => boolean) => Promise<LinkMessage[]>;
  waitFor: (match: (message: LinkMessage) => boolean, timeoutMs: number) => Promise<LinkMessage>;
  onMessage: (listener: (message: LinkMessage) => void) => () => void;
  onClose: (listener: (code: number) => void) => void;
  close: (code?: number) => void;
};

type JoinStopState = 'failed' | 'refused' | 'ended' | 'offline';

type JoinStop = Error & { state: JoinStopState; forget: boolean };

type UploadFile = { sha256: string; kind: 'world' | 'yaml'; bytes: () => Promise<Uint8Array> };

type JoinWorldSpec = {
  game: string;
  module: string;
  worldVersion: string;
  sha256: string;
  size: number;
  attestation?: { client: string; name: string; bundle: Record<string, unknown> };
};

type JoinSlotSpec = { name: string; game: string; yaml: { sha256: string; size: number } };

type JoinSpec = { code: string; displayName: string; token?: string; slots: JoinSlotSpec[]; worlds: JoinWorldSpec[] };

type KeepAliveTiming = { pingMs: number; idleMs: number };

type UntrustedHost = { kind: 'untrusted-certificate'; host: string; port: number; sha256: string };

type ChangedHost = { kind: 'changed-certificate'; host: string; port: number; sha256: string };

type KnownHosts = {
  find: (target: ServerTarget) => Promise<string | undefined>;
  trust: (host: string, port: number, sha256: string) => Promise<void>;
};

type ReceivedFile = { slot: string; name: string; size: number; bytes?: Uint8Array; refused?: string };

type JoinEvent =
  | { event: 'connected'; lobby: string; ap: string }
  | { event: 'welcome'; admission: 'pending' | 'approved'; token: string }
  | { event: 'uploaded'; kind: UploadFile['kind']; sha256: string }
  | { event: 'admission'; state: 'pending' | 'approved' }
  | { event: 'slot'; name: string; state: string; reason?: string }
  | { event: 'phase'; phase: string }
  | { event: 'progress'; message: string }
  | { event: 'started'; seed: string }
  | { event: 'file'; slot: string; name: string; size: number; refused?: string };

type JoinLobbyOptions = {
  transport: SocketTransport;
  spec: JoinSpec;
  uploads: readonly UploadFile[];
  client: ClientInfo;
  onEvent: (event: JoinEvent) => void;
  signal?: AbortSignal;
};

type FollowContext = {
  onEvent: (event: JoinEvent) => void;
  gate: { uploaded: () => void; approved: () => void };
  me: { id?: string };
  seen: { phase?: string; slots: Map<string, string> };
  fail: (error: Error) => void;
  done: (message: LobbyStarted) => void;
};

type FollowHandlers = { [Type in LinkMessage['type']]?: (ctx: FollowContext, message: Extract<LinkMessage, { type: Type }>) => void };

type JoinOutcome ={ started: LobbyStarted; files: ReceivedFile[] };

type Parsed = { message: LinkMessage | null; unreadable?: { re: number; reason: string } };

export type {
  ChangedHost, FollowContext, FollowHandlers, JoinEvent, JoinLobbyOptions, JoinOutcome, JoinSlotSpec, JoinSpec, JoinStop, JoinStopState, JoinWorldSpec, KeepAliveTiming, KnownHosts, LinkMessage, LobbyLink, Parsed, ReceivedFile, UntrustedHost, UploadFile, Waiter,
};
