/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { greetMember } from '../../src/lobby/join/greet-member';

const lobbyWith = (state: 'stopped' | 'hosting', admission: 'approved' | 'pending') => ({
  id: 'lb_1', phase: 'hosting', options: { room: { kind: 'gg' } },
  members: [{ id: 'm1', admission, slots: [] }],
  room: { host: 'archipelago.gg', port: 38281, state },
});

const greet = async (lobby: ReturnType<typeof lobbyWith>) => {
  const sent: unknown[] = [];
  const link = { send: (message: unknown) => { sent.push(message); }, close: () => undefined };
  const ctx = {
    hub: { attach: () => null, reachedHost: () => undefined },
    book: { get: () => Promise.resolve(lobby) },
    deps: {},
    publish: () => undefined,
  };
  await greetMember(ctx as never, { lobbyId: 'lb_1', memberId: 'm1' }, link as never, [{ type: 'welcome' } as never]);
  return sent;
};

describe('K1 I-197 a player greeted while its room is stopped is told so', { tags: ['critical'] }, () => {
  test('an approved player gets room.status stopped after the welcome', async () => {
    expect(await greet(lobbyWith('stopped', 'approved'))).toEqual([{ type: 'welcome' }, { type: 'room.status', state: 'stopped' }]);
  });

  test('a pending player or a hosting room gets no room.status', async () => {
    expect(await greet(lobbyWith('stopped', 'pending'))).toEqual([{ type: 'welcome' }]);
    expect(await greet(lobbyWith('hosting', 'approved'))).toEqual([{ type: 'welcome' }]);
  });
});
