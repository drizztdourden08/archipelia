/* @layer tests @kind test */
import type { Lobby } from '@archipelia/model';
import { describe, expect, test } from 'vitest';
import { isGeneratedRoomPassword } from '../../src/lobby/host/is-generated-room-password';
import { engine, startService } from './security-kit';
import { ROOM, runnerService } from './runner-service';

const lobbyOf = (id: string, passwordRef?: string) => ({ id, options: { server: { passwordRef } } }) as unknown as Pick<Lobby, 'id' | 'options'>;

describe('I-229: a generated room password is a leftover, an owner one is real', { tags: ['critical'] }, () => {
  test('only the lobby-room secret of a lobby with no owner password is generated', () => {
    expect(isGeneratedRoomPassword(lobbyOf('lb_1'), 'lobby-room-lb_1')).toBe(true);
    expect(isGeneratedRoomPassword(lobbyOf('lb_1', ''), 'lobby-room-lb_1')).toBe(true);
    expect(isGeneratedRoomPassword(lobbyOf('lb_1', 'pw-1'), 'lobby-room-lb_1')).toBe(false);
    expect(isGeneratedRoomPassword(lobbyOf('lb_1'), 'pw-1')).toBe(false);
    expect(isGeneratedRoomPassword(lobbyOf('lb_1'), 'lobby-room-lb_2')).toBe(false);
    expect(isGeneratedRoomPassword(lobbyOf('lb_1'), undefined)).toBe(false);
  });

  test('resuming drops a generated password from the run, the room and the vault', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Friday', engine });
    const ref = `lobby-room-${lobby.id}`;
    await kit.store.save({ ...lobby, phase: 'hosting', sessionId: 's1', room: { ...ROOM, state: 'stopped', passwordRef: ref } });
    const order: string[] = [];
    const forgotten: string[] = [];
    const service = runnerService(kit, {
      dropPassword: (id, dropped) => { order.push(`drop ${id} ${dropped}`); return Promise.resolve(); },
      resume: (id) => { order.push(`resume ${id}`); return Promise.resolve({ id, status: 'hosting', createdAt: 0, endpoint: { host: 'h', port: 1 } } as never); },
    }, { forgetSecret: (name) => { forgotten.push(name); return Promise.resolve(); } });
    await service.resumeRoom(lobby.id);
    expect(order).toEqual([`drop s1 ${ref}`, 'resume s1']);
    expect(forgotten).toEqual([ref]);
    const saved = (await kit.store.load()).find((candidate) => candidate.id === lobby.id);
    expect(saved?.room?.passwordRef).toBeUndefined();
    expect(saved?.room?.state).toBe('hosting');
    await kit.stop();
  });

  test('resuming keeps the password the owner set', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Friday', engine });
    const ref = `lobby-room-${lobby.id}`;
    await kit.store.save({ ...lobby, options: { ...lobby.options, server: { ...lobby.options.server, passwordRef: 'pw-1' } }, phase: 'hosting', sessionId: 's1', room: { ...ROOM, state: 'stopped', passwordRef: ref } });
    const dropped: string[] = [];
    const service = runnerService(kit, { dropPassword: (id) => { dropped.push(id); return Promise.resolve(); } });
    await service.resumeRoom(lobby.id);
    expect(dropped).toEqual([]);
    expect((await kit.store.load()).find((candidate) => candidate.id === lobby.id)?.room?.passwordRef).toBe(ref);
    await kit.stop();
  });
});
