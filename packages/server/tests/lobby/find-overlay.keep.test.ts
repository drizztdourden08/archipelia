/* @layer tests @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import type { EngineRuntime } from '@archipelia/model';
import { findOverlay } from '../../src/lobby/overlay/find-overlay';
import { memory } from './memory-files';

const AT = (file: string) => join('/e', 'ap', file);

const ENGINE: EngineRuntime = {
  id: 'ap', apVersion: '0.6.8', apCommit: 'c', pythonVersion: '3.12.16', root: join('/e'), python: '', generate: AT('Generate.py'), multiServer: AT('MultiServer.py'), schemaScript: '',
};

const filesWith = async (level: string, built: boolean) => {
  const files = memory();
  await files.writeJson('lb_1/lobby.json', { worlds: [{ trust: { level } }] });
  if (built) await files.writeBytes('lb_1/overlay/ap', new Uint8Array());
  return files;
};

test('K1 I-244 the engine of a lobby is found where its data folder is now', { tags: ['critical'] }, async () => {
  const found = await findOverlay(await filesWith('verified', true), 'lb_1', ENGINE);
  expect(found?.root).toBe(join('/data', 'lb_1', 'overlay'));
  expect(found?.generate).toBe(join('/data', 'lb_1', 'overlay', 'ap', 'Generate.py'));
});

test('K1 I-244 an unlisted world or a removed engine gives none', { tags: ['critical'] }, async () => {
  expect(await findOverlay(await filesWith('unlisted', true), 'lb_1', ENGINE)).toBeUndefined();
  expect(await findOverlay(await filesWith('verified', false), 'lb_1', ENGINE)).toBeUndefined();
});
