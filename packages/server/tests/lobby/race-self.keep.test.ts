/* @layer tests @kind test */
import { generateKeyPairSync, sign } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import type { PlayHello, RaceBegin, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import { identityTextOf, signedTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { createMemoryPair, createRaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { createLobbyConnection } from '../../src/lobby/link/create-lobby-connection';
import { createRateLimiter } from '../../src/lobby/link/create-rate-limiter';
import { gameOpens } from './open-kit';
import { startService } from './security-kit';

type Kit = Awaited<ReturnType<typeof startService>>;

const GAME = { id: 'relic-of-the-past', version: '0.22.0' };

const connect = (kit: Kit): RaceClient => {
  const [clientEnd, serverEnd] = createMemoryPair();
  createLobbyConnection({ protocol: kit.service.protocol, limiter: createRateLimiter(), transport: serverEnd, address: '10.0.0.9', limit: { bytes: 65536 }, log: () => undefined });
  return createRaceClient(clientEnd, 5000);
};

const helloOf = (joinToken: string, displayName: string, patch: Partial<PlayHello>): PlayHello => ({
  type: 'hello', seq: 1, protocol: { name: 'archipelia-lobby', versions: [1, 2] }, lobby: { joinToken },
  client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
  player: { displayName }, game: GAME, buildCode: `build-${displayName}`, capabilities: ['race.v1'], ...patch,
});

const phase = async (client: RaceClient, wanted: string): Promise<void> => {
  for (;;) if ((await client.next('lobby.state')).phase === wanted) return;
};

const keyPair = () => {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const signText = (text: string) => sign(null, Buffer.from(text, 'utf8'), privateKey).toString('base64url');
  return { x: publicKey.export({ format: 'jwk' }).x ?? '', signText };
};

const startRace = async () => {
  let ahead = 0;
  const kit = await startService({ now: () => Date.now() + ahead });
  const advance = (ms: number) => { ahead += ms; };
  await kit.service.access.set({ mode: 'anybody' });
  const host = connect(kit);
  host.send(gameOpens({ play: 'race', room: 'self' }));
  const { lobby } = await host.next('lobby.open.reply');
  host.send(helloOf(lobby.joinToken, 'Host', { host: lobby.hostToken }));
  expect((await host.next('welcome')).member.host).toBe(true);

  const guest = connect(kit);
  const key = keyPair();
  guest.send(helloOf(lobby.joinToken, 'Guest', { identity: { alg: 'ed25519', publicKey: key.x } }));
  const welcome = await guest.next('welcome');
  const nonce = welcome.identity?.nonce ?? '';
  expect((await guest.next('lobby.setup')).setup.game).toEqual(GAME);
  guest.send({ type: 'identity.proof', seq: 2, signature: key.signText(identityTextOf(nonce, welcome.member.id)) });
  let counter = 0;
  const signed = <Message extends RaceReport | RaceBegin>(message: Message) => {
    counter += 1;
    const body = { ...message, counter };
    return { ...body, sig: key.signText(signedTextOf(body, nonce)) };
  };
  const stop = async () => {
    host.close();
    guest.close();
    await kit.stop();
  };
  return { host, guest, signed, advance, stop };
};

describe('I-264 a race on a self room', { tags: ['critical'] }, () => {
  test('two clients share one start moment, standings and results', async () => {
    const { host, guest, signed, stop } = await startRace();
    guest.send({ type: 'time.ping', seq: 3, sent: 990 });
    expect(await guest.next('time.pong')).toMatchObject({ re: 3, sent: 990 });

    host.send({ type: 'race.begin', seq: 2, countdownMs: 0, visibility: 'all' });
    const [hostStart, guestStart] = [await host.next('race.start'), await guest.next('race.start')];
    expect(guestStart.at).toBe(hostStart.at);
    await phase(host, 'running');
    await phase(guest, 'running');

    guest.send(signed({ type: 'race.report', at: 1500, kind: 'progress', progress: { values: [3], text: 'Forest' } }));
    const standings = await host.next('race.standings');
    expect(standings.rows.find((row) => row.displayName === 'Guest')).toMatchObject({ buildCode: 'build-Guest', progress: { values: [3] } });

    guest.send(signed({ type: 'race.report', at: 8990, kind: 'finished', timeMs: 7990, runHash: 'a'.repeat(64) }));
    await guest.next('race.standings');
    await guest.next('race.standings');
    host.send({ type: 'race.report', at: 8995, kind: 'finished', timeMs: 7995, runHash: 'b'.repeat(64) });
    const results = await guest.next('race.results');
    expect(results).toEqual(await host.next('race.results'));
    expect(results.rows.map((row) => [row.displayName, row.place, row.buildCode])).toEqual([['Guest', 1, 'build-Guest'], ['Host', 2, 'build-Host']]);
    await stop();
  });

  test('refuses a host tool from anyone else and a report with a bad signature', async () => {
    const { guest, signed, stop } = await startRace();
    guest.send(signed({ type: 'race.begin', seq: 3, countdownMs: 0, visibility: 'all' }));
    expect((await guest.next('error')).code).toBe('not-host');
    guest.send({ type: 'race.report', at: 1, kind: 'ready', ready: true, counter: 9, sig: 'A'.repeat(86) });
    expect((await guest.next('error')).code).toBe('auth-failed');
    await stop();
  });
});

describe('I-264 the report rate limit', { tags: ['critical'] }, () => {
  test('refuses a report that comes too fast and accepts a later one', async () => {
    const { host, guest, signed, advance, stop } = await startRace();
    host.send({ type: 'race.begin', seq: 2, countdownMs: 0, visibility: 'all' });
    await phase(guest, 'running');
    const progress = (at: number, value: number) => signed({ type: 'race.report', at, kind: 'progress', progress: { values: [value] } });

    guest.send(progress(100, 1));
    await host.next('race.standings');
    guest.send(progress(200, 2));
    expect((await guest.next('error')).code).toBe('race-phase');
    advance(1000);
    guest.send(progress(1200, 3));
    const standings = await host.next('race.standings');
    expect(standings.rows.find((row) => row.displayName === 'Guest')).toMatchObject({ progress: { values: [3] } });
    await stop();
  });
});
