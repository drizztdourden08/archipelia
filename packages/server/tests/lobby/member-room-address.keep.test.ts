/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { Lobby, LobbyRoom } from '@archipelia/model';
import { reachedHost } from '../../src/listener/reached-host';
import { createLobbyHub } from '../../src/lobby/hub/create-lobby-hub';
import type { LobbyContext } from '../../src/lobby/lobby-context.type';
import type { LobbyServiceDeps } from '../../src/lobby/lobby-service.type';
import { startedFor } from '../../src/lobby/start/started-for';

const NIC = '10.162.0.2';
const ROOM_PORT = 38285;

const member = (id: string) => ({ id, admission: 'approved', slots: [{ name: `P-${id}`, game: 'A Link to the Past', state: 'ok' }] });

const ROOM: LobbyRoom = { seed: 's1', zip: 'AP_s1.zip', host: NIC, port: ROOM_PORT, tls: 'no', files: [], state: 'hosting' };

const SECRETS: LobbyServiceDeps['secrets'] = { get: () => Promise.resolve(null), set: () => Promise.resolve() };

const LOBBY = {
  id: 'l1',
  phase: 'hosting',
  engine: { ap: '0.6.8' },
  options: { room: { kind: 'local', port: ROOM_PORT } },
  members: [member('far'), member('near'), member('self'), member('odd')],
  room: ROOM,
} as Lobby;

const HOST_HEADERS: Record<string, string> = { far: '34.47.45.53:38290', near: `${NIC}:38290`, self: '127.0.0.1:38290', odd: '[2001:db8::1]:38290' };

const contextWith = (publicHost?: string) => {
  const hub = createLobbyHub('1.0.0');
  for (const [memberId, header] of Object.entries(HOST_HEADERS)) {
    const reached = reachedHost(header);
    hub.attach({ lobbyId: LOBBY.id, memberId }, { send: () => undefined, close: () => undefined, ...(reached ? { reachedHost: reached } : {}) });
  }
  const deps = { secrets: SECRETS, ...(publicHost ? { publicHost } : {}) };
  return { deps, hub } as LobbyContext;
};

const roomOf = async (ctx: LobbyContext, memberId: string) => (await startedFor(ctx, LOBBY, memberId))?.room;

describe('K2 the room address in lobby.started', { tags: ['critical'] }, () => {
  test('uses the host each member reached the lobby on, so internet and LAN members both get one they can reach', async () => {
    const ctx = contextWith();
    expect(await roomOf(ctx, 'far')).toMatchObject({ host: '34.47.45.53', port: ROOM_PORT, address: `34.47.45.53:${ROOM_PORT}` });
    expect(await roomOf(ctx, 'near')).toMatchObject({ host: NIC, address: `${NIC}:${ROOM_PORT}` });
  });

  test('falls back to the address of the network card for a member on loopback or with an IPv6 literal host', async () => {
    const ctx = contextWith();
    expect(await roomOf(ctx, 'self')).toMatchObject({ host: NIC, address: `${NIC}:${ROOM_PORT}`, localAddress: `127.0.0.1:${ROOM_PORT}` });
    expect(await roomOf(ctx, 'odd')).toMatchObject({ host: NIC });
  });

  test('uses the configured public host for every member', async () => {
    const ctx = contextWith('play.example.org');
    for (const memberId of Object.keys(HOST_HEADERS)) {
      expect(await roomOf(ctx, memberId)).toMatchObject({ host: 'play.example.org', address: `play.example.org:${ROOM_PORT}` });
    }
  });
});
