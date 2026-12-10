/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { InstallRequest } from '@archipelia/catalog';
import type { CatalogEntry } from '@archipelia/model';
import { startTracked, ZELDA } from './admin-calls-kit';

const ENTRY: CatalogEntry = {
  apworld: 'zelda', game: 'Zelda', displayName: 'A Link to the Past', tags: ['classic'], source: 'index', stability: 'stable',
  versions: [{ version: '1.0.0', url: 'https://x.test/z.apworld' }],
};

const start = async () => {
  const installs: InstallRequest[] = [];
  const removed: string[] = [];
  const rig = await startTracked({
    installed: () => Promise.resolve([ZELDA]),
    catalog: {
      read: () => Promise.resolve({ apVersion: '0.6.8', entries: [ENTRY], problems: 0, fetchedAt: 1 }),
      official: () => Promise.resolve([{ ...ENTRY, apworld: 'clique', game: 'Clique', displayName: 'Clique', tags: [], source: 'official' as const, versions: [] }]),
      packages: () => Promise.resolve({ sha256: 'f'.repeat(64), packages: [{ name: 'numpy', version: '2', pin: 'numpy==2', url: 'u', direct: true }] }),
      install: (request) => {
        installs.push(request);
        return Promise.resolve(ZELDA);
      },
      remove: (apworld) => Promise.resolve(void removed.push(apworld)),
    },
  });
  return { rig, installs, removed };
};

describe('I-210 game calls list, search, show, install and remove worlds', { tags: ['critical'] }, () => {
  test('game.list, game.search and game.show read the installed games and the catalog', async () => {
    const { rig } = await start();
    expect(await rig.call('game.list')).toEqual([{ apworld: 'zelda', game: 'Zelda', version: '1.0.0', source: 'index', verified: true, trust: null }]);
    expect(await rig.call('game.search', { text: 'LINK' })).toMatchObject({ entries: [{ apworld: 'zelda', versions: ['1.0.0'] }] });
    expect(await rig.call('game.search', { text: 'clique' })).toMatchObject({ entries: [{ apworld: 'clique', source: 'official' }] });
    expect(await rig.call('game.search', { text: 'metroid' })).toMatchObject({ entries: [] });
    expect(await rig.call('game.show', { game: 'Zelda' })).toMatchObject({ apworld: 'zelda', options: [{ key: 'goal' }, { key: 'death_link' }, { key: 'count' }] });
    await expect(rig.call('game.show', { game: 'Metroid' })).rejects.toThrow('not installed');
  });

  test('game.install of an index world needs the packages accepted, and accepts them on request', async () => {
    const { rig, installs } = await start();
    await rig.call('game.install', { kind: 'index', apworld: 'zelda', version: '1.0.0' });
    expect(installs[0]).toEqual({ kind: 'index', apworld: 'zelda', version: '1.0.0' });
    const done = await rig.call('game.install', { kind: 'index', apworld: 'zelda', version: '1.0.0', acceptPackages: true });
    expect(done).toMatchObject({ apworld: 'zelda' });
    expect(installs[1]).toMatchObject({ acceptPackages: { sha256: 'f'.repeat(64), packages: ['numpy==2'] } });
    expect(rig.events.map((event) => event.stage)).toEqual(['prepare', 'install', 'done', 'prepare', 'install', 'done']);
  });

  test('game.packages previews, game.remove removes, and an unknown kind is refused', async () => {
    const { rig, removed } = await start();
    expect(await rig.call('game.packages', { apworld: 'zelda' })).toMatchObject({ packages: [{ pin: 'numpy==2' }] });
    expect(await rig.call('game.remove', { apworld: 'zelda' })).toEqual({ apworld: 'zelda' });
    expect(removed).toEqual(['zelda']);
    await expect(rig.call('game.install', { kind: 'zip' })).rejects.toThrow('kind is index');
    expect(rig.events.at(-1)).toMatchObject({ type: 'job.update', stage: 'failed' });
  });
});
