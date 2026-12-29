/* @layer testing @kind logic */
import type { Transport } from '../../node/transport/transport.type';
import type { RaceServer, RaceServerOptions, RaceWorld } from './race.type';
import { DEFAULT_ACCESS_SETTINGS } from '../../access/access.constants';
import { DEFAULT_TIMEOUT_MS } from '../fake/fake.constants';
import { createMemoryPair } from '../transport/create-memory-pair';
import { createRaceClient } from './create-race-client';
import { createRaceLink } from './create-race-link';
import { RACE_LOOPBACK } from './race.constants';

const createRaceServer = (options: RaceServerOptions = {}): RaceServer => {
  const world: RaceWorld = {
    lobbies: [],
    access: options.access ?? DEFAULT_ACCESS_SETTINGS,
    now: options.now ?? Date.now,
    serial: 0,
  };
  const attach = (transport: Transport, address: string = RACE_LOOPBACK) => {
    createRaceLink(world, transport, address);
  };
  const connect = (address?: string) => {
    const [clientEnd, serverEnd] = createMemoryPair();
    attach(serverEnd, address);
    return createRaceClient(clientEnd, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  };
  return { attach, connect, lobbies: () => world.lobbies };
};

export { createRaceServer };
