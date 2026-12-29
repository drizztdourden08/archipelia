/* @layer core @kind types */
import type { ServerAccess } from './access/access.type';
import type { LobbyHub } from './hub/lobby-hub.type';
import type { LiveGate } from './live/live.type';
import type { LobbyServiceDeps } from './lobby-service.type';
import type { RoundTimers } from './seek/seek.type';
import type { Lobby } from '@archipelia/model';
import type { createLobbyBook } from './state/create-lobby-book';
import type { createQueue } from './state/create-queue';
import type { EventTables } from './table/table.type';
import type { createUploads } from './upload/create-uploads';

type LobbyBook = ReturnType<typeof createLobbyBook>;

type LobbyContext = {
  deps: LobbyServiceDeps;
  access: ServerAccess;
  book: LobbyBook;
  hub: LobbyHub;
  now: () => number;
  queue: ReturnType<typeof createQueue>;
  roomPorts: Set<number>;
  publish: (lobby: Lobby) => void;
  uploads: ReturnType<typeof createUploads>;
  live: LiveGate;
  roundTimers: RoundTimers;
  tables: EventTables;
};

export type { LobbyContext };
