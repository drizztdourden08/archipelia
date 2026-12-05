/* @layer tests @kind test */
import { X509Certificate, createHash } from 'node:crypto';
import { afterEach, describe, expect, test } from 'vitest';
import { probeLobby } from '../../electron/lobbies/join/probe-lobby';
import type { KnownLobbies } from '../../electron/lobbies/lobbies.type';
import { ENGINE, startFixture } from './admin-fixture';
import { TEST_CERT, TEST_KEY } from './test-certificate';

type Fixture = Awaited<ReturnType<typeof startFixture>>;

const running: Fixture[] = [];

afterEach(async () => {
  await Promise.all(running.splice(0).map((fixture) => fixture.stop()));
});

const sha256 = createHash('sha256').update(new X509Certificate(TEST_CERT).raw).digest('hex');

const pinned = (pin: string | undefined): KnownLobbies => ({ find: () => Promise.resolve(pin), trust: () => Promise.resolve() });

const withSecureLobby = async () => {
  const fixture = await startFixture({ port: 0, mode: 'off', tls: { key: TEST_KEY, cert: TEST_CERT } });
  running.push(fixture);
  const lobby = await fixture.started.core.lobbies.create({
    name: 'Friday seed', engine: ENGINE, options: { admission: 'open', maxSlots: 4, room: { kind: 'archipelago-gg' } },
  });
  return { address: `wss://127.0.0.1:${fixture.endpoint.port}`, code: lobby.code, port: fixture.endpoint.port };
};

describe('S2 trusting a lobby server own certificate on first use', { tags: ['standard'] }, () => {
  test('a self-signed certificate with no known pin turns into an untrusted-certificate result', async () => {
    const { address, code, port } = await withSecureLobby();
    expect(await probeLobby(address, code, pinned(undefined))).toMatchObject({
      ok: false, untrusted: { kind: 'untrusted-certificate', host: '127.0.0.1', port, sha256 },
    });
  });

  test('a known pin is used and the lobby answers', async () => {
    const { address, code } = await withSecureLobby();
    expect(await probeLobby(address, code, pinned(sha256))).toMatchObject({ ok: true, name: 'Friday seed' });
  });

  test('a pin that no longer matches is a hard error', async () => {
    const { address, code } = await withSecureLobby();
    const probe = await probeLobby(address, code, pinned('0'.repeat(64)));
    expect(probe).toMatchObject({ ok: false, message: expect.stringContaining('certificate changed') as string });
    expect(probe.untrusted).toBeUndefined();
  });
});
