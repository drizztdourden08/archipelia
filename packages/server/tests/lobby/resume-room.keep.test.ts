/* @layer tests @kind test */
import type { Session } from '@archipelia/model';
import { describe, expect, test } from 'vitest';
import { resumedSession } from '../../src/testing/resumed-session';
import { adminHandlers } from '../../src/listener/admin/admin-handlers';
import { createAdminSession } from '../../src/listener/admin/create-admin-session';
import { engine, startService } from './security-kit';
import { ROOM, runnerService } from './runner-service';

const session = createAdminSession(() => undefined);

const lobbyWith = async (state?: 'stopped', resume: (id: string) => Promise<Session> = (id) => Promise.resolve(resumedSession(id)), sessionId: string | null = 's1') => {
  const kit = await startService();
  const lobby = await kit.service.create({ name: 'Friday', engine });
  await kit.store.save({ ...lobby, phase: 'hosting', ...(sessionId ? { sessionId } : {}), ...(state ? { room: { ...ROOM, state } } : {}) });
  const service = runnerService(kit, { resume });
  return { kit, lobbyId: lobby.id, service };
};

describe('K7 I-194: a stopped lobby room can be resumed', { tags: ['critical'] }, () => {
  test('a stopped room asks the session service to resume its session', async () => {
    const resumed: string[] = [];
    const { kit, lobbyId, service } = await lobbyWith('stopped', (id) => { resumed.push(id); return Promise.resolve(resumedSession(id, { host: 'room.example', port: 4242 })); });
    await service.resumeRoom(lobbyId);
    expect(resumed).toEqual(['s1']);
    expect((await kit.store.load()).find((l) => l.id === lobbyId)?.room).toMatchObject({ state: 'hosting', host: 'room.example', port: 4242 });
    await kit.stop();
  });

  test('a lobby with no room or no session refuses plainly', async () => {
    for (const [state, sessionId] of [[undefined, 's1'], ['stopped', null]] as const) {
      const { kit, lobbyId, service } = await lobbyWith(state, undefined, sessionId);
      await expect(service.resumeRoom(lobbyId)).rejects.toThrow('no stopped room');
      await kit.stop();
    }
  });

  test('a blocked resume passes its reason on', async () => {
    const { kit, lobbyId, service } = await lobbyWith('stopped', () => Promise.reject(new Error('This run has no seed to resume.')));
    await expect(service.resumeRoom(lobbyId)).rejects.toThrow('no seed to resume');
    await kit.stop();
  });

  test('the room.resume admin call goes to the service with the lobby id', async () => {
    const asked: string[] = [];
    const service = { resumeRoom: (id: string) => { asked.push(id); return Promise.resolve(undefined); } };
    const handler = adminHandlers['room.resume'];
    if (!handler) throw new Error('no room.resume handler');
    const reply = await handler({ service, sandbox: 'off' } as never, { lobbyId: 'lb_1' }, session);
    expect(asked).toEqual(['lb_1']);
    expect(reply).toBeNull();
    await expect(handler({ service, sandbox: 'off' } as never, {}, session)).rejects.toThrow('lobbyId');
  });
});
