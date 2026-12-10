/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { Session, SessionTemplate } from '@archipelia/model';
import type { LobbyRun } from '@archipelia/sessions';
import type { MemberRef } from '../../src/lobby/lobby-service.type';
import { engine, helloOf, holdFiles, linkOf, startService } from './security-kit';
import { ROOM, runnerService } from './runner-service';

type Kit = Awaited<ReturnType<typeof startService>>;
type Service = Kit['service'];

const HOST = { displayName: 'Host', slots: [{ name: 'Host', game: 'Clique', yaml: 'name: Host\ngame: Clique\n', worldVersion: '1.0.0' }] };

const stoppedRun = (template: SessionTemplate, lobby: LobbyRun): Session =>
  ({ id: 's', snapshot: template, status: 'failed', createdAt: 0, lobbyId: lobby.lobbyId, error: 'stopped by the test' });

const joinThenLeave = async (kit: Kit, lobbyId: string): Promise<MemberRef> => {
  const { link } = linkOf();
  const joined = await kit.service.protocol.join(helloOf(), link);
  if (!joined.ok) throw new Error(joined.failure.message);
  await holdFiles(kit.store, lobbyId, ['W', 'Y']);
  await kit.service.protocol.settle(lobbyId);
  kit.service.protocol.detach(joined.value, link);
  return joined.value;
};

const slotState = async (service: Service, ref: MemberRef) =>
  (await service.get(ref.lobbyId))?.members.find((member) => member.id === ref.memberId)?.slots[0]?.state;

describe('I-221 a slot check always ends', { tags: ['critical'] }, () => {
  test('a member who left before approval is checked once the host approves, even after a room ran', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Late', engine, options: { admission: 'host-approval' } });
    const ref = await joinThenLeave(kit, lobby.id);
    expect(await slotState(kit.service, ref)).toBe('checking');
    const held = await kit.service.get(lobby.id);
    if (!held) throw new Error('no lobby');
    await kit.store.save({ ...held, phase: 'hosting', sessionId: 's1', room: { ...ROOM, state: 'hosting' } });
    const service = runnerService(kit, { running: () => false });
    await service.approve(lobby.id, ref.memberId);
    expect(await slotState(service, ref)).toBe('ok');
    await kit.stop();
  });
});

describe('I-221 start refuses a slot that is not ready', { tags: ['critical'] }, () => {
  test('a slot waiting for approval stops the start, is named, and nothing runs until it is approved', async () => {
    let runs = 0;
    const kit = await startService({ run: (template, run) => {
      runs += 1;
      return Promise.resolve(stoppedRun(template, run));
    } });
    const lobby = await kit.service.create({ name: 'Wait', engine, options: { admission: 'host-approval' } });
    await kit.service.addHost(lobby.id, HOST);
    const ref = await joinThenLeave(kit, lobby.id);
    await expect(kit.service.start(lobby.id)).rejects.toThrow('A slot is not ready: Link (Link) waits for the host to approve its player.');
    expect({ runs, phase: (await kit.service.get(lobby.id))?.phase }).toEqual({ runs: 0, phase: 'open' });
    await kit.service.approve(lobby.id, ref.memberId);
    await (await kit.service.start(lobby.id)).finished;
    expect(runs).toBe(1);
    await kit.stop();
  });

  test('the refusal names every slot that is not ready and says how to fix it', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Many', engine, options: { admission: 'host-approval' } });
    await kit.service.addHost(lobby.id, HOST);
    await joinThenLeave(kit, lobby.id);
    await kit.service.protocol.join(helloOf({ player: { displayName: 'Zelda' }, slots: [] }), linkOf().link);
    const failure = await kit.service.start(lobby.id).then(() => '', (error: unknown) => String(error));
    expect(failure).toContain('Link (Link) waits for the host to approve its player');
    expect(failure).toContain('Approve the player or allow the world, or remove that player or slot');
    expect(failure).not.toContain('Zelda');
    await kit.stop();
  });
});
