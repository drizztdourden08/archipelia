/* @layer core @kind logic */
import type { HostTarget } from '@archipelia/model';
import { listOwnAddresses } from '../network/list-own-addresses';
import { createServerAccess } from './access/create-server-access';
import { memoryAccessStore } from './access/memory-access-store';
import { createLobbyAdmin } from './host/create-lobby-admin';
import { createLobbyHub } from './hub/create-lobby-hub';
import { createLiveGate } from './live/create-live-gate';
import { localRoomPorts } from './race-rooms/local-room-ports';
import { withRoomPort } from './race-rooms/with-room-port';
import type { LobbyContext } from './lobby-context.type';
import type { LobbyServiceDeps } from './lobby-service.type';
import { createLobbyProtocol } from './protocol/create-lobby-protocol';
import { createRoundTimers } from './seek/create-round-timers';
import { createSessionTracker } from './start/create-session-tracker';
import { createLobbyBook } from './state/create-lobby-book';
import { createQueue } from './state/create-queue';
import { createEventTables } from './table/create-event-tables';
import { createUploads } from './upload/create-uploads';

const createLobbyService = (deps: LobbyServiceDeps) => {
  const hub = createLobbyHub(deps.serverVersion);
  const now = deps.now ?? Date.now;
  const tables = createEventTables();
  const ctx: LobbyContext = {
    deps,
    access: createServerAccess(deps.access ?? memoryAccessStore(), listOwnAddresses),
    hub,
    book: createLobbyBook(deps.store, now),
    now,
    queue: createQueue(),
    roomPorts: new Set(),
    uploads: createUploads(() => ctx),
    live: createLiveGate(),
    roundTimers: createRoundTimers(),
    tables,
    publish: (lobby) => {
      if (lobby.phase === 'closed') tables.forget(lobby.id);
      hub.publish(lobby);
      deps.emit(lobby);
    },
  };
  const withHostPort = <T>(target: HostTarget, host: (target: HostTarget) => Promise<T>) => withRoomPort(ctx, target, host);
  return { ...createLobbyAdmin(ctx), withHostPort, localRoomPorts: () => localRoomPorts(ctx), access: { get: ctx.access.get, set: ctx.access.set }, protocol: createLobbyProtocol(ctx), onSessionEvent: createSessionTracker(ctx) };
};

export { createLobbyService };
