/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { engine, startService } from './security-kit';
import { ROOM, runnerService } from './runner-service';

const restarted = async (alive = false) => {
  const kit = await startService();
  const lobby = await kit.service.create({ name: 'Friday', engine });
  await kit.store.save({ ...lobby, phase: 'hosting', sessionId: 's1', room: { ...ROOM, state: 'hosting' } });
  const service = runnerService(kit, { running: () => alive });
  return { kit, lobbyId: lobby.id, service };
};

describe('K6 I-182: a lobby left hosting by a server restart can be started again', { tags: ['critical'] }, () => {
  test('a hosting lobby with no live room passes the phase gate and keeps its session id', async () => {
    const { kit, lobbyId, service } = await restarted(false);
    await expect(service.start(lobbyId)).rejects.toThrow('no slot is ready to play');
    const kept = await service.get(lobbyId);
    expect(kept?.sessionId).toBe('s1');
    await kit.stop();
  });

  test('a hosting lobby with a live room still refuses to start', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Friday', engine });
    const held = await kit.service.get(lobby.id);
    Object.assign(held ?? {}, { phase: 'hosting', sessionId: 's1', room: { ...ROOM, state: 'hosting' } });
    await expect(kit.service.start(lobby.id)).rejects.toThrow('cannot start');
    await kit.stop();
  });

  test('the restart marks the dead room stopped so room.stop and room.command answer plainly', async () => {
    const { kit, lobbyId, service } = await restarted(false);
    expect((await service.get(lobbyId))?.room?.state).toBe('stopped');
    await expect(service.stopRoom(lobbyId)).rejects.toThrow('no running room');
    await expect(service.sendRoomCommand(lobbyId, '/players')).rejects.toThrow('no running room');
    await kit.stop();
  });
});
