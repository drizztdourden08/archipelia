/* @layer tests @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import type { EngineRuntime } from '@archipelia/model';
import type { HostTool, Registry } from '@archipelia/trust';
import { lobbyEngine } from '../../src/lobby/overlay/lobby-engine';
import { memory } from './memory-files';

const AT = (file: string) => join('/e', 'ap', file);

const ENGINE: EngineRuntime = {
  id: 'ap', apVersion: '0.6.8', apCommit: 'c', pythonVersion: '3.12.16', root: join('/e'), python: '', generate: AT('Generate.py'), multiServer: AT('MultiServer.py'), schemaScript: '',
};

const filesWith = async (level: string, built: boolean) => {
  const files = memory();
  await files.writeJson('lb_1/lobby.json', { id: 'lb_1', worlds: [{ trust: { level } }], members: [{ admission: 'approved', slots: [{ state: 'ok', game: 'OOTRR' }] }] });
  if (built) await files.writeBytes('lb_1/overlay/ap', new Uint8Array());
  return files;
};

const TOOL: HostTool = { id: 'ootrr', version: '1', option: 'ootrr_options.ootrr_exe', exe: 'ootrr.exe', assets: {} };

const REGISTRY: Registry = {
  format: 1, clients: [], blocked: [],
  games: [{ game: 'OOTRR', module: 'ootrr', displayName: 'OOTRR', home: '', tags: [], client: 'c', release: { repo: '', world: '', manifest: '', bundle: '' }, hostTools: [TOOL] }],
};

const engineIn = async (level: string, built: boolean) => lobbyEngine(await filesWith(level, built), {
  trust: { registry: () => Promise.resolve(REGISTRY) },
  hostTools: (tools) => Promise.resolve(tools.map((tool) => ({ tool, exePath: '/tools/ootrr.exe', dir: '/tools' }))),
})('lb_1', ENGINE);

test('K1 I-244 the engine of a lobby is found where its data folder is now, with the tools its games need', { tags: ['critical'] }, async () => {
  const found = await engineIn('verified', true);
  expect(found?.runtime.root).toBe(join('/data', 'lb_1', 'overlay'));
  expect(found?.runtime.generate).toBe(join('/data', 'lb_1', 'overlay', 'ap', 'Generate.py'));
  expect(found?.hostOptions).toEqual({ 'ootrr_options.ootrr_exe': '/tools/ootrr.exe' });
});

test('K1 I-244 an unlisted world or a removed engine gives none', { tags: ['critical'] }, async () => {
  expect(await engineIn('unlisted', true)).toBeUndefined();
  expect(await engineIn('verified', false)).toBeUndefined();
});
