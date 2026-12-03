/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { Endpoint } from '@archipelia/model';
import { roomResumed } from '../../src/lobby/start/room-resumed';

const WOKE: Endpoint = { host: 'archipelago.gg', port: 51234, roomUrl: 'https://archipelago.gg/room/cm9vbQ' };

const stoppedLobby = () => ({
  id: 'lb_1', phase: 'hosting', sessionId: 'r1', closesAt: 0, options: { room: { kind: 'gg' } },
  members: [{ id: 'm1', admission: 'approved', slots: [] }, { id: 'm2', admission: 'pending', slots: [] }],
  room: { host: 'archipelago.gg', port: 38281, roomUrl: WOKE.roomUrl, state: 'stopped' },
});

const contextWith = (lobby: ReturnType<typeof stoppedLobby>, reached?: string) => {
  const sent: { memberId: string; message: unknown }[] = [];
  const published: unknown[] = [];
  const ctx = {
    now: () => 1000,
    book: { commit: (_id: string, change: (draft: typeof lobby) => void) => { change(lobby); return Promise.resolve(lobby); } },
    deps: {},
    hub: { connected: () => ['m1', 'm2'], reachedHost: () => reached, send: (to: { memberId: string }, message: unknown) => { sent.push({ memberId: to.memberId, message }); } },
    publish: (next: unknown) => { published.push(next); },
  };
  return { ctx, sent, published };
};

describe('K1 I-190 a resumed room tells joined players its address', { tags: ['critical'] }, () => {
  test('a gg room that woke on a new port updates the lobby room and sends the address in room.status', async () => {
    const lobby = stoppedLobby();
    const { ctx, sent, published } = contextWith(lobby);
    await roomResumed(ctx as never, lobby as never, { id: 'r1', endpoint: WOKE } as never);
    expect(lobby.room).toMatchObject({ state: 'hosting', host: 'archipelago.gg', port: 51234 });
    expect(published).toEqual([lobby]);
    expect(sent).toEqual([{ memberId: 'm1', message: { type: 'room.status', state: 'hosting', address: 'archipelago.gg:51234' } }]);
  });

  test('a room on the lobby server sends each player the host it reached the lobby at', async () => {
    const lobby = { ...stoppedLobby(), options: { room: { kind: 'local' } }, room: { host: '10.162.0.2', port: 38285, state: 'stopped' } };
    const { ctx, sent } = contextWith(lobby as never, '34.47.45.53');
    await roomResumed(ctx as never, lobby as never, { id: 'r1', endpoint: { host: '10.162.0.2', port: 38285 } } as never);
    expect(sent).toEqual([{ memberId: 'm1', message: { type: 'room.status', state: 'hosting', address: '34.47.45.53:38285' } }]);
  });

  test('K1 I-195 an approved player with a seat gets lobby.started again, after room.status', async () => {
    const seat = { name: 'Link', game: 'OOTRR', state: 'ok' };
    const lobby = {
      ...stoppedLobby(), engine: { ap: '0.6.7' },
      members: [{ id: 'm1', admission: 'approved', slots: [seat] }, { id: 'm2', admission: 'pending', slots: [] }],
      room: { host: 'archipelago.gg', port: 38281, roomUrl: WOKE.roomUrl, state: 'stopped', seed: 'S1', tls: 'no', files: [] },
    };
    const { ctx, sent } = contextWith(lobby as never);
    await roomResumed(ctx as never, lobby as never, { id: 'r1', endpoint: WOKE } as never);
    expect(sent.map((entry) => (entry.message as { type: string }).type)).toEqual(['room.status', 'lobby.started']);
    expect(sent[1]).toMatchObject({ memberId: 'm1', message: { seed: 'S1', room: { address: 'archipelago.gg:51234' }, slots: [{ name: 'Link', game: 'OOTRR' }] } });
  });

  test('a lobby that follows another run sends nothing', async () => {
    const lobby = { ...stoppedLobby(), sessionId: 'other' };
    const { ctx, sent } = contextWith(lobby);
    await roomResumed(ctx as never, lobby as never, { id: 'r1', endpoint: WOKE } as never);
    expect(sent).toEqual([]);
  });
});
