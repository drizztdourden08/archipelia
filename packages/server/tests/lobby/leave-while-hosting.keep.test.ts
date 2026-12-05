/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { ServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { ROOM } from './runner-service';
import { engine, helloOf, linkOf, startService } from './security-kit';

const tokenOf = (sent: ServerMessage[]) => {
  const welcome = sent.find((message) => message.type === 'welcome');
  return welcome?.type === 'welcome' ? welcome.member.token : '';
};

const seated = async () => {
  const kit = await startService();
  const lobby = await kit.service.create({ name: 'Leave', engine, options: { admission: 'open' }, seats: ['Link'] });
  const first = linkOf();
  const joined = await kit.service.protocol.join(helloOf({ seat: 'Link' }), first.link);
  if (!joined.ok) throw new Error(joined.failure.message);
  return { kit, lobby, ref: joined.value, first, token: tokenOf(first.sent) };
};

describe('K8 I-208: leaving after the start keeps the seat', { tags: ['critical'] }, () => {
  test('leave before start removes the member and its world', async () => {
    const { kit, lobby, ref, first } = await seated();
    expect((await kit.service.get(lobby.id))?.worlds.length).toBeGreaterThan(0);
    await kit.service.protocol.leave(ref);
    const after = await kit.service.get(lobby.id);
    expect(after?.members).toEqual([]);
    expect(after?.worlds).toEqual([]);
    expect(first.closed).toEqual([1000]);
    await kit.stop();
  });

  test('leave while hosting keeps the member and world, closes the link, and a rejoin takes the same seat', async () => {
    const { kit, lobby, ref, first, token } = await seated();
    Object.assign((await kit.service.get(lobby.id)) ?? {}, { phase: 'hosting', sessionId: 's1', room: { ...ROOM, state: 'hosting' } });
    await kit.service.protocol.leave(ref);
    const after = await kit.service.get(lobby.id);
    expect(after?.members.map((member) => ({ id: member.id, seat: member.seat }))).toEqual([{ id: ref.memberId, seat: 'Link' }]);
    expect(after?.worlds.map((world) => world.memberId)).toEqual([ref.memberId]);
    expect(first.closed).toEqual([1000]);
    const again = linkOf();
    const resumed = await kit.service.protocol.join(helloOf({ resume: token, seat: 'Link' }), again.link);
    expect(resumed).toMatchObject({ ok: true, value: { memberId: ref.memberId } });
    await kit.stop();
  });
});
