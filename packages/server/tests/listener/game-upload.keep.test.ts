/* @layer tests @kind test */
import { createHash } from 'node:crypto';
import { afterEach, describe, expect, test } from 'vitest';
import type { InstallRequest } from '@archipelia/catalog';
import { startLobbyRig } from '../../src/testing';
import { toolsOf, ZELDA } from './admin-calls-kit';

const BYTES = Buffer.from('apworld bytes');
const SHA = createHash('sha256').update(BYTES).digest('hex');

const stops: (() => Promise<void>)[] = [];

afterEach(async () => {
  await Promise.all(stops.splice(0).map((stop) => stop()));
});

const start = async () => {
  const installs: InstallRequest[] = [];
  const rig = await startLobbyRig(toolsOf({
    catalog: {
      read: () => Promise.reject(new Error('unused')),
      packages: () => Promise.resolve({ sha256: '', packages: [] }),
      install: (request) => {
        installs.push(request);
        return Promise.resolve(ZELDA);
      },
      remove: () => Promise.resolve(),
    },
  }));
  stops.push(rig.stop);
  return { rig, installs };
};

const upload = async (rig: Awaited<ReturnType<typeof start>>['rig'], sha256 = SHA) => {
  const begun = await rig.call('game.upload.begin', { fileName: 'zelda.apworld', size: BYTES.length, sha256 });
  const { uploadId } = begun as { uploadId: string };
  await rig.call('game.upload.chunk', { uploadId, offset: 0, data: BYTES.subarray(0, 5).toString('base64') });
  await rig.call('game.upload.chunk', { uploadId, offset: 5, data: BYTES.subarray(5).toString('base64') });
  return uploadId;
};

describe('I-210 an uploaded apworld installs once and is then forgotten', { tags: ['critical'] }, () => {
  test('installs the uploaded bytes when the sha256 matches, then forgets the upload', async () => {
    const { rig, installs } = await start();
    const uploadId = await upload(rig);
    await rig.call('game.install', { kind: 'file', uploadId });
    expect(installs[0]).toMatchObject({ kind: 'file', fileName: 'zelda.apworld' });
    expect(Buffer.from((installs[0] as { bytes: Uint8Array }).bytes).equals(BYTES)).toBe(true);
    await expect(rig.call('game.install', { kind: 'file', uploadId })).rejects.toThrow('no upload');
  });

  test('refuses a wrong sha256, a gap in the chunks, a size over the cap and a path as a file name', async () => {
    const { rig, installs } = await start();
    const wrong = await upload(rig, 'b'.repeat(64));
    await expect(rig.call('game.install', { kind: 'file', uploadId: wrong })).rejects.toThrow('sha256');
    const begun = await rig.call('game.upload.begin', { fileName: 'a.apworld', size: 10, sha256: SHA });
    const { uploadId } = begun as { uploadId: string };
    await expect(rig.call('game.upload.chunk', { uploadId, offset: 4, data: 'AAAA' })).rejects.toThrow('starts at 0');
    await expect(rig.call('game.install', { kind: 'file', uploadId })).rejects.toThrow('holds 0 of 10');
    await expect(rig.call('game.upload.begin', { fileName: 'a.apworld', size: 64 * 1024 * 1024 + 1, sha256: SHA })).rejects.toThrow('size');
    await expect(rig.call('game.upload.begin', { fileName: '../a.apworld', size: 1, sha256: SHA })).rejects.toThrow('not a path');
    expect(installs).toEqual([]);
  });
});
