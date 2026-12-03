/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { adminHandlers } from '../../src/listener/admin/admin-handlers';
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import { fakeTrust, testDeps } from '../../src/testing';
import { engine, startService } from './security-kit';

const ROOM = { seed: '1', zip: 'z', host: 'h', port: 1, tls: 'no', files: [] } as const;

const lobbyWith = async (state?: 'stopped', resume: (id: string) => Promise<unknown> = () => Promise.resolve(), sessionId: string | undefined = 's1') => {
  const kit = await startService();
  const lobby = await kit.service.create({ name: 'Friday', engine });
  await kit.store.save({ ...lobby, phase: 'hosting', ...(sessionId ? { sessionId } : {}), ...(state ? { room: { ...ROOM, state } } : {}) });
  const base = testDeps({ store: kit.store, output: kit.domains.domain('sessions'), root: kit.dataDir, trust: fakeTrust('active'), run: () => Promise.reject(new Error('none')) });
  const service = createLobbyService({ ...base, runner: { ...base.runner, resume } });
  return { kit, lobbyId: lobby.id, service };
};

describe('K7 I-194: a stopped lobby room can be resumed', { tags: ['critical'] }, () => {
  test('a stopped room asks the session service to resume its session', async () => {
    const resumed: string[] = [];
    const { kit, lobbyId, service } = await lobbyWith('stopped', (id) => { resumed.push(id); return Promise.resolve(); });
    await service.resumeRoom(lobbyId);
    expect(resumed).toEqual(['s1']);
    await kit.stop();
  });

  test('a lobby with no room or no session refuses plainly', async () => {
    for (const [state, sessionId] of [[undefined, 's1'], ['stopped', undefined]] as const) {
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
    const reply = await adminHandlers['room.resume']({ service, sandbox: 'off' } as never, { lobbyId: 'lb_1' });
    expect(asked).toEqual(['lb_1']);
    expect(reply).toBeNull();
    await expect(adminHandlers['room.resume']({ service, sandbox: 'off' } as never, {})).rejects.toThrow('lobbyId');
  });
});
