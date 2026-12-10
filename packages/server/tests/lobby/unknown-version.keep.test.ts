/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { engine, helloOf, infoRequest, linkOf, startService } from './security-kit';

describe('K5 a game with no known version is not a fixed world', { tags: ['critical'] }, () => {
  test('the info reply leaves it out and a player of any build still joins', async () => {
    const kit = await startService();
    const lobby = await kit.service.create({ name: 'Files', engine });
    await kit.service.addHost(lobby.id, { displayName: 'Host', slots: [{ name: 'Host', game: 'ChecksFinder', yaml: 'name: Host\ngame: ChecksFinder\n', worldVersion: 'unknown' }] });
    const reply = await kit.service.protocol.info(infoRequest);
    if (!reply.ok) throw new Error(reply.failure.message);
    expect(reply.value.lobby.worlds).toEqual([]);
    expect((await kit.service.protocol.join(helloOf(), linkOf().link)).ok).toBe(true);
    await kit.stop();
  });
});
