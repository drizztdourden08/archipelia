/* @layer core @kind types */
import type { ClientMessage, Failure, ServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Transport } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { LobbyProtocol } from '../lobby-service-api.type';
import type { LobbyLink, LobbyMessage, MemberRef } from '../lobby-service.type';
import type { createRateLimiter } from './create-rate-limiter';

type RateLimiter = ReturnType<typeof createRateLimiter>;

type KeepAlive = { ping: () => void; heardAt: () => number };

type ConnectionOptions = {
  protocol: LobbyProtocol;
  limiter: RateLimiter;
  transport: Transport;
  address: string;
  reachedHost?: string | undefined;
  keepAlive?: KeepAlive;
  limit: { bytes: number };
  drained?: () => Promise<void>;
  log: (message: string) => void;
};

type ConnectionState = { welcomed: boolean; closed: boolean; version: number; ref?: MemberRef; upload?: string };

type Wire = {
  link: LobbyLink;
  send: (message: LobbyMessage) => void;
  fail: (failure: Failure, re?: number) => void;
  helloArrived: () => void;
  infoAnswered: () => void;
  drained: () => Promise<void>;
};

type Conversation = { options: ConnectionOptions; state: ConnectionState; wire: Wire };

type MemberHandler = (conversation: Conversation, ref: MemberRef, message: ClientMessage) => Promise<Iterable<ServerMessage>>;

export type { ConnectionOptions, ConnectionState, Conversation, KeepAlive, MemberHandler, RateLimiter, Wire };
