/* @layer tests @kind test */
import { Client, LoginError } from 'archipelago.js';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { Session } from '@archipelia/model';
import type { LiveRoomSnapshot } from '@archipelia/sessions/live-room';
import { createLiveRoomService } from '../../electron/live-room/create-live-room-service';
import { presetPlayer, templateOf } from '../sessions/session-fixtures';

const SESSION: Session = {
  id: 's1', createdAt: 0, status: 'hosting', endpoint: { host: '127.0.0.1', port: 38281 },
  snapshot: templateOf({ players: [presetPlayer(1, 'Ana')] }),
};

const setup = (login: (client: Client) => void) => {
  const clients: Client[] = [];
  const sent: { holder: number; snapshot: LiveRoomSnapshot }[] = [];
  const createClient = () => {
    const client = new Client();
    login(client);
    vi.spyOn(client.socket, 'disconnect');
    clients.push(client);
    return client;
  };
  const service = createLiveRoomService({
    runOf: () => Promise.resolve(SESSION),
    passwordOf: () => Promise.resolve(null),
    emit: (holder, snapshot) => sent.push({ holder, snapshot }),
    log: () => undefined,
    createClient,
  });
  return { service, clients, sent };
};

const hangs = (client: Client) => { vi.spyOn(client, 'login').mockReturnValue(new Promise<never>(() => undefined)); };

beforeEach(() => { vi.useFakeTimers(); });

afterEach(() => { vi.useRealTimers(); });

describe('K1 live room service', { tags: ['critical'] }, () => {
  test('two holders share one connection and the last one to leave closes it', async () => {
    const { service, clients } = setup(hangs);
    await service.watch('s1', 1);
    await service.watch('s1', 2);
    expect(clients).toHaveLength(1);
    service.unwatch('s1', 1);
    expect(clients[0]?.socket.disconnect).not.toHaveBeenCalled();
    service.unwatch('s1', 2);
    expect(clients[0]?.socket.disconnect).toHaveBeenCalled();
  });

  test('dropping a session closes its room and tells the holders it is idle', async () => {
    const { service, clients, sent } = setup(hangs);
    await service.watch('s1', 1);
    service.dropSession('s1');
    expect(clients[0]?.socket.disconnect).toHaveBeenCalled();
    expect(sent.at(-1)).toMatchObject({ holder: 1, snapshot: { sessionId: 's1', phase: 'idle' } });
  });

  test('a refused password asks for one', async () => {
    const { service, sent } = setup((client) => { vi.spyOn(client, 'login').mockRejectedValue(new LoginError('refused', ['InvalidPassword'])); });
    await service.watch('s1', 1);
    await vi.advanceTimersByTimeAsync(100);
    expect(sent.at(-1)?.snapshot.passwordNeed).toBe('ask');
    service.closeAll();
  });

  test('a retry that was waiting does nothing once the room is left', async () => {
    const { service, clients } = setup((client) => { vi.spyOn(client, 'login').mockRejectedValue(new Error('unreachable')); });
    await service.watch('s1', 1);
    await vi.advanceTimersByTimeAsync(100);
    service.unwatch('s1', 1);
    await vi.advanceTimersByTimeAsync(60000);
    expect(clients).toHaveLength(1);
  });
});
