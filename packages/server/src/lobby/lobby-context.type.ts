/* @layer core @kind types */
import type { ServerAccess } from './access/access.type';
import type { LobbyHub } from './hub/lobby-hub.type';
import type { LobbyServiceDeps } from './lobby-service.type';
import type { Lobby } from '@archipelia/model';
import type { createLobbyBook } from './state/create-lobby-book';
import type { createQueue } from './state/create-queue';
import type { createUploads } from './upload/create-uploads';

type LobbyBook = ReturnType<typeof createLobbyBook>;

type LobbyContext = {
  deps: LobbyServiceDeps;
  access: ServerAccess;
  book: LobbyBook;
  hub: LobbyHub;
  now: () => number;
  queue: ReturnType<typeof createQueue>;
  publish: (lobby: Lobby) => void;
  uploads: ReturnType<typeof createUploads>;
};

export type { LobbyContext };
