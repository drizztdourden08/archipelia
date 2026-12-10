/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { clientInfo, helloOf } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { specOf } from '../../electron/joins/spec-of';
import type { JoinRecord, JoinWorld } from '../../electron/joins/joins.type';

const bundle = { mediaType: 'application/vnd.dev.sigstore.bundle.v0.3+json' };

const recordWith = (world: JoinWorld): JoinRecord => ({
  id: 'j1', address: 'host:1', code: 'ABCD', displayName: 'Cy', slotName: 'Cy', game: 'Quest', state: 'connecting', createdAt: 1, updatedAt: 1,
  yaml: { text: '', sha256: 'y', size: 1 }, world,
});

const world: JoinWorld = { module: 'quest_world', worldVersion: '1.0.0', sha256: 'x', size: 1, path: 'quest_world.apworld' };

describe('the join hello names the signed client only for a verified release', { tags: ['critical'] }, () => {
  test('a release game with a kept bundle gets its registry client id and an attestation proof', () => {
    const hello = helloOf(specOf(recordWith({ ...world, attestation: { client: 'soh-archipelia', name: 'SoH', bundle } })), clientInfo('Archipelia', '0.1.0'), '0.6.8');
    expect(hello.client).toMatchObject({ id: 'soh-archipelia', name: 'SoH' });
    expect(hello.worlds[0]?.proof).toEqual({ method: 'github-attestation', bundle });
  });

  test('a manual game keeps the archipelia client and no proof', () => {
    const hello = helloOf(specOf(recordWith(world)), clientInfo('Archipelia', '0.1.0'), '0.6.8');
    expect(hello.client.id).toBe('archipelia');
    expect(hello.worlds[0]?.proof).toEqual({ method: 'none' });
  });
});
