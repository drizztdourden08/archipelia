/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import { fakeTrust, testDeps } from '../../src/testing';
import { engine, fileOf, helloOf, linkOf, startService } from './security-kit';

const GAME = 'Bumper Stickers';

const joinWithHostGames = async (installed: string[] | undefined) => {
  const kit = await startService();
  const service = createLobbyService({
    ...testDeps({ store: kit.store, output: kit.domains.domain('sessions'), root: kit.dataDir, trust: fakeTrust('active'), run: () => Promise.reject(new Error('no run in this test')) }),
    installedGames: () => Promise.resolve(installed),
  });
  await service.create({ name: 'Room', engine });
  const yaml = fileOf('Y');
  const hello = helloOf({ capabilities: ['slots.yaml'], worlds: [], slots: [{ name: 'Joiner', game: GAME, yaml: { sha256: yaml.sha256, size: yaml.bytes.length } }] });
  const result = await service.protocol.join(hello, linkOf().link);
  await kit.stop();
  return result;
};

describe('lobby join: games the host can generate', { tags: ['critical'] }, () => {
  test('a game the host does not have, sent without an apworld, is refused with a clear message', async () => {
    const result = await joinWithHostGames([]);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.failure.message).toBe(`The host does not have the game ${GAME}. Send its .apworld with the join, or ask the host to install it.`);
  });

  test('a game the host has installed or built in joins without an apworld', async () => {
    expect((await joinWithHostGames(['A Link to the Past', GAME])).ok).toBe(true);
  });

  test('nobody is refused when the host cannot read its games', async () => {
    expect((await joinWithHostGames(undefined)).ok).toBe(true);
  });
});
