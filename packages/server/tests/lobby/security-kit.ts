/* @layer tests @kind test */
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Hello } from '@drizztdourden08/archipelia-lobby-protocol';
import { createScenarioKit } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import type { Session, SessionTemplate } from '@archipelia/model';
import type { LobbyRun } from '@archipelia/sessions';
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import type { LobbyLink, LobbyMessage, LobbyServiceDeps, LobbyTrust } from '../../src/lobby/lobby-service.type';
import { createLobbyStore } from '../../src/lobby/store/create-lobby-store';
import { createNodeDomains } from '../../src/node';
import { fakeTrust, testDeps } from '../../src/testing';
import { memory } from './memory-files';

type KitOptions = { trust?: LobbyTrust; run?: (template: SessionTemplate, lobby: LobbyRun) => Promise<Session>; now?: () => number; deps?: Partial<LobbyServiceDeps> };

const kit = createScenarioKit();

const fileOf = (name: string) => {
  const file = kit.files.find((entry) => entry.name === name);
  if (!file) throw new Error(`the kit has no ${name}`);
  return file;
};

const helloOf = (patch: Partial<Hello> = {}): Hello => {
  const world = fileOf('W');
  const yaml = fileOf('Y');
  return {
    type: 'hello', seq: 1, protocol: { name: 'archipelia-lobby', versions: [1] }, lobby: { code: 'K7QM-4XT2' }, resume: null,
    client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
    player: { displayName: 'Link' }, archipelago: { version: '0.6.8' }, capabilities: ['slots.yaml', 'worlds.upload'],
    worlds: [{ game: 'Relic of the Past', module: 'relic_of_the_past', worldVersion: '0.1.0', sha256: world.sha256, size: world.bytes.length, proof: { method: 'github-attestation', bundle: {} } }],
    slots: [{ name: 'Link', game: 'Relic of the Past', yaml: { sha256: yaml.sha256, size: yaml.bytes.length } }],
    ...patch,
  };
};

const linkOf = () => {
  const sent: LobbyMessage[] = [];
  const closed: number[] = [];
  const link: LobbyLink = { send: (message) => sent.push(message), close: (code) => closed.push(code) };
  return { link, sent, closed };
};

const neverRuns = () => Promise.reject(new Error('no run in this test'));

const startService = async (options: KitOptions = {}) => {
  const dataDir = await mkdtemp(join(tmpdir(), 'archipelia-security-'));
  const domains = createNodeDomains(dataDir);
  const store = createLobbyStore(domains.domain('lobbies'));
  const trust = options.trust ?? fakeTrust('active');
  const deps = testDeps({ store, output: domains.domain('sessions'), root: dataDir, trust, run: options.run ?? neverRuns });
  const service = createLobbyService({ ...deps, ...options.deps, ...(options.now ? { now: options.now } : {}) });
  const stop = () => rm(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  return { service, store, dataDir, domains, stop };
};

const startHeldCheck = async () => {
  let release = () => undefined as void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  let reach = () => undefined as void;
  const reached = new Promise<void>((resolve) => { reach = resolve; });
  const held = await startService({ trust: fakeTrust('active', false, () => { reach(); return gate; }) });
  return { kit: held, release: () => release(), reached };
};

const engine = { id: 'ap-0.6.8', ap: '0.6.8', python: '3.12.0' };

const holdFiles = async (store: ReturnType<typeof createLobbyStore>, lobbyId: string, names: string[]) => {
  for (const name of names) await store.writeFile(lobbyId, fileOf(name).sha256, fileOf(name).bytes);
};

const admin = { token: () => Promise.resolve('t'), watch: () => () => undefined, engines: () => Promise.resolve([]), files: memory() };

const infoRequest = { type: 'lobby.info' as const, protocol: { name: 'archipelia-lobby', versions: [1] }, lobby: { code: 'K7QM-4XT2' } };

const tokenOf = (sent: LobbyMessage[]) => {
  const welcome = sent.find((message) => message.type === 'welcome');
  return welcome?.type === 'welcome' ? welcome.member.token : '';
};

export { admin, engine, fileOf, helloOf, holdFiles, infoRequest, linkOf, startHeldCheck, startService, tokenOf };
