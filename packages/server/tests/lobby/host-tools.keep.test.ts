/* @layer tests @kind test */
import { createHash } from 'node:crypto';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, test } from 'vitest';
import { strToU8, zipSync } from 'fflate';
import type { DataFiles } from '@archipelia/model';
import type { HostTool } from '@archipelia/trust';
import { createHostTools } from '../../src/lobby/host-tools/create-host-tools';

const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

const octal = (value: number, width: number) => value.toString(8).padStart(width - 1, '0');

const tarOf = (files: Record<string, string>): Uint8Array => {
  const blocks: Buffer[] = [];
  for (const [name, text] of Object.entries(files)) {
    const header = Buffer.alloc(512);
    header.write(name, 0, 'utf8');
    header.write(octal(0o644, 8), 100, 'ascii');
    header.write(octal(text.length, 12), 124, 'ascii');
    header.write('0', 156, 'ascii');
    blocks.push(header, Buffer.concat([Buffer.from(text), Buffer.alloc((512 - (text.length % 512)) % 512)]));
  }
  return gzipSync(Buffer.concat([...blocks, Buffer.alloc(1024)]));
};

const memory = (): DataFiles & { bytes: Map<string, Uint8Array> } => {
  const bytes = new Map<string, Uint8Array>();
  const json = new Map<string, unknown>();
  return {
    bytes,
    path: (rel = '') => `/data/${rel}`,
    exists: (rel) => Promise.resolve(bytes.has(rel) || json.has(rel)),
    readJson: <T,>(rel: string, fallback: T) => Promise.resolve(json.has(rel) ? (json.get(rel) as T) : fallback),
    writeJson: (rel, value) => Promise.resolve(void json.set(rel, value)),
    readText: () => Promise.resolve(null),
    writeText: () => Promise.resolve(),
    readBytes: (rel) => Promise.resolve(bytes.get(rel) ?? null),
    writeBytes: (rel, data) => Promise.resolve(void bytes.set(rel, data)),
    list: () => Promise.resolve([]),
    remove: (rel) => Promise.resolve(void [...bytes.keys()].filter((key) => key.startsWith(rel)).forEach((key) => bytes.delete(key))),
  };
};

const toolOf = (archive: Uint8Array, url: string, patch: { size?: number; sha256?: string } = {}): HostTool => ({
  id: 'demo', version: '1.0.0', option: 'demo_options.demo_exe', exe: 'demo.exe',
  assets: { win32: { url, size: patch.size ?? archive.length, sha256: patch.sha256 ?? sha(archive) } },
});

const zipped = zipSync({ 'demo-1/bin/demo.exe': strToU8('MZ'), 'demo-1/readme.txt': strToU8('hi') });

describe('K4 I-179: host tools are fetched, checked and unpacked before generation', { tags: ['critical'] }, () => {
  test('a zip is downloaded, checked, unpacked and its exe found anywhere inside', async () => {
    const files = memory();
    const ready = await createHostTools({ files }, () => Promise.resolve(zipped), 'win32')([toolOf(zipped, 'https://x.test/demo.zip')]);
    expect(ready[0]?.exePath).toBe('/data/demo/1.0.0/files/demo-1/bin/demo.exe');
    expect(files.bytes.has('demo/1.0.0/files/demo-1/readme.txt')).toBe(true);
  });

  test('a tar.gz is unpacked the same way', async () => {
    const files = memory();
    const archive = tarOf({ 'demo/demo.exe': 'ELF' });
    const ready = await createHostTools({ files }, () => Promise.resolve(archive), 'win32')([toolOf(archive, 'https://x.test/demo.tar.gz')]);
    expect(ready[0]?.exePath).toBe('/data/demo/1.0.0/files/demo/demo.exe');
  });

  test('a verified tool is reused without another download', async () => {
    const files = memory();
    let fetched = 0;
    const ensure = createHostTools({ files }, () => {
      fetched += 1;
      return Promise.resolve(zipped);
    }, 'win32');
    const tool = toolOf(zipped, 'https://x.test/demo.zip');
    await ensure([tool]);
    await ensure([tool]);
    expect(fetched).toBe(1);
  });

  test.each([
    ['a wrong size', { size: 1 }, 'the registry says 1'],
    ['a wrong hash', { sha256: '0'.repeat(64) }, 'SHA-256'],
  ])('%s stops the start and names the tool', async (_name, patch, reason) => {
    const files = memory();
    const run = createHostTools({ files }, () => Promise.resolve(zipped), 'win32')([toolOf(zipped, 'https://x.test/demo.zip', patch)]);
    await expect(run).rejects.toThrow(/host tool demo 1\.0\.0 could not be prepared/);
    await expect(run).rejects.toThrow(reason);
    expect(files.bytes.size).toBe(0);
  });

  test('each step logs one line, and a failure logs its reason', async () => {
    const lines: string[] = [];
    const ports = { files: memory(), log: (line: string) => void lines.push(line) };
    const tool = toolOf(zipped, 'https://x.test/demo.zip');
    await createHostTools(ports, () => Promise.resolve(zipped), 'win32')([tool]);
    await createHostTools(ports, () => Promise.resolve(zipped), 'win32')([tool]);
    expect(lines.map((line) => line.split(':')[0])).toEqual(['host tool download', 'host tool demo 1.0.0', 'host tool demo 1.0.0', 'host tool demo 1.0.0']);
    expect(lines.some((line) => line.includes('cache hit'))).toBe(true);
    const bad = toolOf(zipped, 'https://x.test/demo.zip', { sha256: '0'.repeat(64) });
    await expect(createHostTools({ files: memory(), log: (line) => void lines.push(line) }, () => Promise.resolve(zipped), 'win32')([bad])).rejects.toThrow();
    expect(lines.at(-1)).toContain('failed: the download does not match');
  });

  test('K4 I-199 off Windows a registry exe named with .exe finds the binary without .exe', async () => {
    const linuxZip = zipSync({ 'demo-1/demo': strToU8('ELF') });
    const tool = toolOf(linuxZip, 'https://x.test/demo.zip');
    const linux = { ...tool, assets: { linux: tool.assets.win32 } } as HostTool;
    const ready = await createHostTools({ files: memory() }, () => Promise.resolve(linuxZip), 'linux')([linux]);
    expect(ready[0]?.exePath).toBe('/data/demo/1.0.0/files/demo-1/demo');
    await expect(createHostTools({ files: memory() }, () => Promise.resolve(linuxZip), 'win32')([tool])).rejects.toThrow('holds no demo.exe');
  });

  test('an archive without the exe, and a platform without a build, both fail loudly', async () => {
    const files = memory();
    const other = zipSync({ 'a.txt': strToU8('x') });
    await expect(createHostTools({ files }, () => Promise.resolve(other), 'win32')([toolOf(other, 'https://x.test/a.zip')])).rejects.toThrow('holds no demo.exe');
    await expect(createHostTools({ files }, () => Promise.resolve(other), 'linux')([toolOf(other, 'https://x.test/a.zip')])).rejects.toThrow('no build for linux');
  });
});

describe('K5 I-181: offline mode makes no request for host tools', { tags: ['critical'] }, () => {
  const refuse = () => Promise.reject(new Error('a request was made'));
  const tool = toolOf(zipped, 'https://x.test/files/demo.zip');
  const offline = { ARCHIPELIA_OFFLINE: '1' };

  const seeded = async (name: string, bytes: Uint8Array) => {
    const dir = await mkdtemp(join(tmpdir(), 'host-tools-'));
    await writeFile(join(dir, name), bytes);
    return dir;
  };

  test('offline with nothing cached fails with the named message and never fetches', async () => {
    const run = createHostTools({ files: memory() }, refuse, 'win32', offline)([tool]);
    await expect(run).rejects.toThrow('The host tool demo 1.0.0 could not be prepared: offline and not cached (set ARCHIPELIA_HOST_TOOLS_DIR)');
  });

  test('offline uses a verified cached copy without a request', async () => {
    const files = memory();
    await createHostTools({ files }, () => Promise.resolve(zipped), 'win32')([tool]);
    const ready = await createHostTools({ files }, refuse, 'win32', offline)([tool]);
    expect(ready[0]?.exePath).toBe('/data/demo/1.0.0/files/demo-1/bin/demo.exe');
  });

  test('offline unpacks the archive found in the host tools folder by its file name', async () => {
    const env = { ...offline, ARCHIPELIA_HOST_TOOLS_DIR: await seeded('demo.zip', zipped) };
    const ready = await createHostTools({ files: memory() }, refuse, 'win32', env)([tool]);
    expect(ready[0]?.exePath).toBe('/data/demo/1.0.0/files/demo-1/bin/demo.exe');
  });

  test('a seeded archive is checked like a download', async () => {
    const env = { ...offline, ARCHIPELIA_HOST_TOOLS_DIR: await seeded('demo.zip', strToU8('not the archive')) };
    await expect(createHostTools({ files: memory() }, refuse, 'win32', env)([tool])).rejects.toThrow('the registry says');
  });

  test('online, the host tools folder is read before any download', async () => {
    const env = { ARCHIPELIA_HOST_TOOLS_DIR: await seeded('demo.zip', zipped) };
    const ready = await createHostTools({ files: memory() }, refuse, 'win32', env)([tool]);
    expect(ready).toHaveLength(1);
  });
});
