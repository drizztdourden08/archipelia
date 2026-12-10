/* @layer tests @kind test */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { describe, expect, test } from 'vitest';
import { resolveLobby } from '../../server/cli/lobby-ref/resolve-lobby';

const fake = (lobbies: { id: string; name: string }[]): AdminClient => ({ call: () => Promise.resolve(lobbies) }) as unknown as AdminClient;

const LOBBIES = [{ id: 'l1', name: 'Friday' }, { id: 'l2', name: 'Saturday' }, { id: 'l3', name: 'friday' }];

describe('resolveLobby', () => {
  test('finds a lobby by id, case-insensitively', async () => {
    expect(await resolveLobby(fake(LOBBIES), 'L2')).toEqual({ id: 'l2', name: 'Saturday' });
  });

  test('finds a lobby by exact name, case-insensitively', async () => {
    expect(await resolveLobby(fake(LOBBIES), 'SATURDAY')).toEqual({ id: 'l2', name: 'Saturday' });
  });

  test('refuses an unknown ref and lists the lobbies', async () => {
    await expect(resolveLobby(fake(LOBBIES), 'nope')).rejects.toThrow(/Friday \(l1\), Saturday \(l2\)/);
  });

  test('refuses an ambiguous name and lists the matches', async () => {
    await expect(resolveLobby(fake(LOBBIES), 'friday')).rejects.toThrow(/More than one lobby.*l1.*l3/);
  });
});
