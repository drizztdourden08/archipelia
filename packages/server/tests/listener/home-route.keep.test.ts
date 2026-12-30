/* @layer tests @kind test */
import { createHash, X509Certificate } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Lobby } from '@archipelia/model';
import type { ServerHost } from '@drizztdourden08/brock-electron/server';
import { afterEach, describe, expect, test } from 'vitest';
import type { CoreDomains } from '../../src';
import { startCore } from '../../src';
import { homeProof } from '../../src/listener/home/home-proof';
import { startListener } from '../../src/listener/start-listener';
import { createNodeDomains, createNodeRest, makeCertificate } from '../../src/node';
import { LAN_ONLY } from '../../src/start/reach/reach.constants';
import { admin, engine, startService } from '../lobby/security-kit';
import { fakeReachPorts } from '../start/fake-reach-ports';
import { ask } from './home-client';

const ROUNDS = 1000;
const HOME = ['GET /archipelia/home HTTP/1.1'];

const certificate = () => makeCertificate({ host: 'Archipelia', dns: [], ips: [] }, 365);

const stops: (() => Promise<unknown>)[] = [];

afterEach(async () => {
  for (const stop of stops.splice(0).reverse()) await stop();
});

const proofSignals = () => {
  const signals = new Map<string, { done: Promise<void>; finish: () => void }>();
  return (code: string) => {
    const known = signals.get(code);
    if (known) return known;
    let finish = () => undefined as void;
    const done = new Promise<void>((resolve) => { finish = resolve; });
    const made = { done, finish: () => finish() };
    signals.set(code, made);
    return made;
  };
};

const serve = async () => {
  let made = 0;
  const watchers = new Set<(lobby: Lobby) => void>();
  const signalOf = proofSignals();
  const kit = await startService({ deps: { newCode: () => `K7QM4XT${(made += 1)}`, emit: (lobby) => watchers.forEach((watcher) => watcher(lobby)) } });
  stops.push(kit.stop);
  const tls = { ...(await certificate()), homeOnly: true };
  const watch = (watcher: (lobby: Lobby) => void) => {
    watchers.add(watcher);
    return () => void watchers.delete(watcher);
  };
  const listener = await startListener({
    service: kit.service, host: '127.0.0.1', port: 0, serverVersion: 't', admin: { ...admin, watch }, tls, homeRounds: ROUNDS,
    onHomeProof: (code) => signalOf(code).finish(),
  });
  stops.push(listener.stop);
  return { service: kit.service, port: listener.port, cert: tls.cert, proven: (code: string) => signalOf(code).done };
};

describe('I-274 the home routes of the lobby port', { tags: ['critical'] }, () => {
  test('answers over TLS with one proof for each open lobby', async () => {
    const { service, port, cert, proven } = await serve();
    const open = await service.create({ name: 'Open', engine });
    const closed = await service.create({ name: 'Closed', engine });
    await service.close(closed.id);
    await proven(open.code);
    const [head = '', body = ''] = (await ask(port, HOME)).split('\r\n\r\n');
    expect(head).toContain('200 OK');
    expect(head).toContain('Content-Type: application/json');
    const answer = JSON.parse(body) as { v: number; salt: string; proofs: string[] };
    const fingerprint = createHash('sha256').update(new X509Certificate(cert).raw).digest('hex');
    const proof = await homeProof(open.code, Buffer.from(answer.salt, 'hex'), fingerprint, ROUNDS);
    expect(answer).toMatchObject({ v: 1, proofs: [proof] });
  });

  test('is refused with an Origin header and over plain', async () => {
    const { port } = await serve();
    expect(await ask(port, [...HOME, 'Origin: https://localhost'])).toMatch(/^HTTP\/1\.1 403/);
    expect(await ask(port, HOME, false)).toMatch(/^HTTP\/1\.1 4\d\d/);
  });

  test('answers 404 for a room port the service does not host', async () => {
    const { port } = await serve();
    const upgrade = ['GET /archipelia/room/38281 HTTP/1.1', 'Upgrade: websocket', 'Connection: Upgrade'];
    expect(await ask(port, upgrade)).toMatch(/^HTTP\/1\.1 404/);
  });

  test('leaves the internet opening off for a home certificate', async () => {
    const dataDir = await mkdtemp(join(tmpdir(), 'archipelia-home-'));
    stops.push(() => rm(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
    const host: ServerHost<CoreDomains> = { dataDir, args: [], log: () => undefined, domains: createNodeDomains(dataDir) };
    const server = startCore(host, createNodeRest(host, { automation: true }));
    stops.push(server.stop);
    const tls = { ...(await certificate()), homeOnly: true };
    const endpoint = await server.listen({ port: 0, mode: 'lan-and-internet', tls, reachPorts: fakeReachPorts() });
    expect(endpoint.secure).toBe(true);
    expect(endpoint.reach().lobbyPort).toBe(LAN_ONLY);
  });
});
