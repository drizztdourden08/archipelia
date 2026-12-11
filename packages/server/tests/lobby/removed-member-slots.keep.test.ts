/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { engine, helloOf, linkOf, startService } from './security-kit';

describe('K1 a removed member frees its slots', { tags: ['critical'] }, () => {
  test('a pending member whose connection closes is dropped and its slot name can be joined again', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Drop', engine, options: { admission: 'host-approval' } });
    const first = linkOf();
    const joined = await kit.service.protocol.join(helloOf(), first.link);
    if (!joined.ok) throw new Error(joined.failure.message);
    await kit.service.protocol.detach(joined.value, first.link);
    expect((await kit.service.get(lobby.id))?.members.some((entry) => entry.id === joined.value.memberId)).toBe(false);
    const again = await kit.service.protocol.join(helloOf(), linkOf().link);
    if (!again.ok) throw new Error(again.failure.message);
    const member = (await kit.service.get(lobby.id))?.members.find((entry) => entry.id === again.value.memberId);
    expect(member?.slots.map((slot) => slot.name)).toEqual(['Link']);
    await kit.stop();
  });

  test('after remove, the same slot name can be joined again without a clash', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Rejoin', engine, options: { admission: 'host-approval' } });
    const first = await kit.service.protocol.join(helloOf(), linkOf().link);
    if (!first.ok) throw new Error(first.failure.message);
    await kit.service.remove(lobby.id, first.value.memberId, 'Kicked');
    const removed = (await kit.service.get(lobby.id))?.members.find((entry) => entry.id === first.value.memberId);
    expect(removed).toMatchObject({ admission: 'removed', slots: [] });
    const again = await kit.service.protocol.join(helloOf(), linkOf().link);
    if (!again.ok) throw new Error(again.failure.message);
    const member = (await kit.service.get(lobby.id))?.members.find((entry) => entry.id === again.value.memberId);
    expect(member?.slots.map((slot) => slot.name)).toEqual(['Link']);
    await kit.stop();
  });
});
