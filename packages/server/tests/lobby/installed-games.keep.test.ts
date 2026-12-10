/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import { fakeTrust, testDeps } from '../../src/testing';
import { engine, fileOf, helloOf, linkOf, startService } from './security-kit';

const GAME = 'Bumper Stickers';

const startHost = async (installed: string[] | undefined) => {
  const kit = await startService();
  const service = createLobbyService({
    ...testDeps({ store: kit.store, output: kit.domains.domain('sessions'), root: kit.dataDir, trust: fakeTrust('active'), run: () => Promise.reject(new Error('no run in this test')) }),
    installedGames: () => Promise.resolve(installed),
  });
  return { service, stop: kit.stop };
};

const withoutWorld = () => {
  const yaml = fileOf('Y');
  return helloOf({ worlds: [], slots: [{ name: 'Joiner', game: GAME, yaml: { sha256: yaml.sha256, size: yaml.bytes.length } }] });
};

describe('lobby join: games the host can generate', { tags: ['critical'] }, () => {
  test('a game the host does not have, sent without an apworld, is refused with a clear message', async () => {
    const kit = await startHost([]);
    await kit.service.create({ name: 'Room', engine });
    const result = await kit.service.protocol.join(withoutWorld(), linkOf().link);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.failure.message).toBe(`The host does not have the game ${GAME}. Send its .apworld with the join, or ask the host to install it.`);
    await kit.stop();
  });

  test('a game the host has installed joins without an apworld', async () => {
    const kit = await startHost([GAME]);
    await kit.service.create({ name: 'Room', engine });
    const result = await kit.service.protocol.join(withoutWorld(), linkOf().link);
    expect(result.ok).toBe(true);
    await kit.stop();
  });

  test('a game built into the engine passes when the host list names it', async () => {
    const kit = await startHost(['A Link to the Past', GAME]);
    await kit.service.create({ name: 'Room', engine });
    expect((await kit.service.protocol.join(withoutWorld(), linkOf().link)).ok).toBe(true);
    await kit.stop();
  });

  test('nobody is refused when the host cannot read its games', async () => {
    const kit = await startHost(undefined);
    await kit.service.create({ name: 'Room', engine });
    expect((await kit.service.protocol.join(withoutWorld(), linkOf().link)).ok).toBe(true);
    await kit.stop();
  });
});
