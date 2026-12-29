/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { LobbyMessage } from '../../src/lobby/lobby-service.type';
import { openRequest } from './open-kit';
import { helloOf } from './race-kit';
import { linkOf, startService, tokenOf } from './security-kit';

const memberNamed = (sent: LobbyMessage[], name: string) =>
  sent.flatMap((message) => (message.type === 'lobby.state' ? message.members : [])).filter((member) => member.displayName === name).at(-1);

const twoMembers = async () => {
  const kit = await startService();
  await kit.service.access.set({ mode: 'anybody' });
  const opened = await kit.service.protocol.open(openRequest(), '10.0.0.9');
  if (!opened.ok) throw new Error(opened.failure.message);
  const { joinToken, hostToken } = opened.value.lobby;
  const enter = async (name: string, patch: Parameters<typeof helloOf>[2]) => {
    const client = linkOf();
    const joined = await kit.service.protocol.join(helloOf(joinToken, name, patch), client.link);
    if (!joined.ok) throw new Error(joined.failure.message);
    return { ...client, ref: joined.value };
  };
  const host = await enter('Host', { host: hostToken });
  const guest = await enter('Link', {});
  return { kit, host, guest, enter };
};

describe('I-266 the others see who lost the connection', { tags: ['critical'] }, () => {
  test('a member is away while it has no connection, and no longer once it is back', async () => {
    const { kit, host, guest, enter } = await twoMembers();
    expect(memberNamed(host.sent, 'Link')).not.toHaveProperty('away');
    kit.service.protocol.detach(guest.ref, guest.link);
    await expect.poll(() => memberNamed(host.sent, 'Link')).toMatchObject({ away: true });
    await enter('Link', { resume: tokenOf(guest.sent) });
    expect(memberNamed(host.sent, 'Link')).not.toHaveProperty('away');
    await kit.stop();
  });
});
