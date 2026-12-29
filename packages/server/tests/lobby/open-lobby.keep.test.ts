/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { LobbyOpen, PlayLobbyBrowseReply } from '@drizztdourden08/archipelia-lobby-protocol';
import { browseRequest, gameOpens, openRequest } from './open-kit';
import { helloOf } from './race-kit';
import { linkOf, startService } from './security-kit';
import { createServerAccess } from '../../src/lobby/access/create-server-access';
import { memoryAccessStore } from '../../src/lobby/access/memory-access-store';

const ADDRESS = '10.0.0.9';

const openWith = async (patch: Parameters<Awaited<ReturnType<typeof startService>>['service']['access']['set']>[0], request: LobbyOpen = openRequest()) => {
  const kit = await startService();
  await kit.service.access.set(patch);
  const outcome = await kit.service.protocol.open(request, ADDRESS);
  return { kit, outcome };
};

describe('I-263 who may open a lobby', { tags: ['critical'] }, () => {
  test('a server with no saved access refuses lobby.open from another computer', async () => {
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

describe('I-263 this computer', { tags: ['critical'] }, () => {
  test('the own addresses of the server open in local mode, unless denied', async () => {
    const access = createServerAccess(memoryAccessStore(), () => ['192.168.1.20']);
    await access.set({ mode: 'local' });
    expect(await access.decide('192.168.1.20', undefined)).toEqual({ ok: true });
    expect(await access.decide('::ffff:192.168.1.20', undefined)).toEqual({ ok: true });
    expect(await access.decide('192.168.1.21', undefined)).toMatchObject({ ok: false });
    await access.set({ deny: ['192.168.1.20'] });
    expect(await access.decide('192.168.1.20', undefined)).toMatchObject({ ok: false });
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
    const hello = helloOf('', 'Link', { lobby: { code: outcome.value.lobby.code }, host: outcome.value.lobby.hostToken });
    expect((await kit.service.protocol.join(hello, link)).ok).toBe(true);
    expect(sent.find((message) => message.type === 'welcome')).toMatchObject({ member: { host: true, admission: 'approved' } });
    await kit.stop();
  });
});
