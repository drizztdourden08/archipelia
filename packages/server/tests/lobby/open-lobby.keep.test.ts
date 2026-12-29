/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { LobbyOpen, PlayHello, PlayLobbyBrowseReply } from '@drizztdourden08/archipelia-lobby-protocol';
import { browseRequest, gameOpens, openRequest } from './open-kit';
import { linkOf, startService } from './security-kit';

const ADDRESS = '10.0.0.9';

const openWith = async (patch: Parameters<Awaited<ReturnType<typeof startService>>['service']['access']['set']>[0], request: LobbyOpen = openRequest()) => {
  const kit = await startService();
  await kit.service.access.set(patch);
  const outcome = await kit.service.protocol.open(request, ADDRESS);
  return { kit, outcome };
};

describe('I-263 who may open a lobby', { tags: ['critical'] }, () => {
  test('a server is closed by default and refuses lobby.open', async () => {
    const kit = await startService();
    expect(await kit.service.protocol.open(openRequest(), ADDRESS)).toMatchObject({ ok: false, failure: { code: 'open-refused' } });
    expect(await kit.service.list()).toEqual([]);
    await kit.stop();
  });

  test('anybody may open when the server says so', async () => {
    const { kit, outcome } = await openWith({ mode: 'anybody' });
    expect(outcome).toMatchObject({ ok: true, value: { type: 'lobby.open.reply' } });
    await kit.stop();
  });

  test('password mode asks for the password and checks it', async () => {
    const { kit, outcome } = await openWith({ mode: 'password', password: 'triforce' });
    expect(outcome).toMatchObject({ ok: false, failure: { code: 'password-needed' } });
    expect(await kit.service.protocol.open(openRequest('ganon'), ADDRESS)).toMatchObject({ ok: false, failure: { code: 'password-wrong' } });
    expect((await kit.service.protocol.open(openRequest('triforce'), ADDRESS)).ok).toBe(true);
    await kit.stop();
  });

  test('a denied address is refused whatever else allows it', async () => {
    const { kit, outcome } = await openWith({ mode: 'anybody', allow: [ADDRESS], deny: [ADDRESS] });
    expect(outcome).toMatchObject({ ok: false, failure: { code: 'open-refused' } });
    await kit.stop();
  });
});

describe('I-263 a lobby a game opens', { tags: ['critical'] }, () => {
  test('a protocol 1 client does not see a race lobby', async () => {
    const { kit } = await openWith({ mode: 'anybody' }, gameOpens({ play: 'race', room: 'self' }));
    const old = await kit.service.protocol.browse({ ...browseRequest, protocol: { name: 'archipelia-lobby', versions: [1] } });
    const current = await kit.service.protocol.browse(browseRequest);
    expect(old).toMatchObject({ ok: true, value: { lobbies: [] } });
    expect(current.ok && (current.value as PlayLobbyBrowseReply).lobbies.map((lobby) => lobby.play)).toEqual(['race']);
    await kit.stop();
  });

  test('a self room lobby opens with no engine and its opener is the host', async () => {
    const { kit, outcome } = await openWith({ mode: 'anybody' }, gameOpens({ play: 'race', room: 'self' }));
    if (!outcome.ok) throw new Error(outcome.failure.message);
    const [lobby] = await kit.service.list();
    expect(lobby?.engine).toBeUndefined();
    const { link, sent } = linkOf();
    const hello: PlayHello = {
      type: 'hello', protocol: { name: 'archipelia-lobby', versions: [1, 2] }, lobby: { code: outcome.value.lobby.code }, host: outcome.value.lobby.hostToken,
      client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
      player: { displayName: 'Link' }, game: { id: 'relic-of-the-past', version: '0.22.0' }, buildCode: 'build-1', capabilities: ['race.v1'],
    };
    expect((await kit.service.protocol.join(hello, link)).ok).toBe(true);
    expect(sent.find((message) => message.type === 'welcome')).toMatchObject({ member: { host: true, admission: 'approved' } });
    await kit.stop();
  });
});
