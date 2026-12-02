/* @layer tests @kind test */
import { createHash } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import { strToU8, zipSync } from 'fflate';
import type { DataFiles } from '@archipelia/model';
import type { HostTool } from '@archipelia/trust';
import { createHostTools } from '../../src/lobby/host-tools/create-host-tools';

const memory = (): DataFiles => {
  const bytes = new Map<string, Uint8Array>();
  const json = new Map<string, unknown>();
  return {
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

describe('K4 I-185: host tool installs are serialized per tool and version', { tags: ['critical'] }, () => {
  test('two concurrent calls to ensureHostTool fetch once and return the same exe path', async () => {
    const archive = zipSync({ 'demo-1/bin/demo.exe': strToU8('MZ') });
    const tool: HostTool = {
      id: 'demo', version: '1.0.0', option: 'demo_options.demo_exe', exe: 'demo.exe',
      assets: { win32: { url: 'https://x.test/demo.zip', size: archive.length, sha256: createHash('sha256').update(archive).digest('hex') } },
    };
    let fetched = 0;
    const fetchBytes = async () => {
      fetched += 1;
      await new Promise((resolve) => setTimeout(resolve, 20));
      return archive;
    };
    const ensure = createHostTools({ files: memory() }, fetchBytes, 'win32');
    const [first, second] = await Promise.all([ensure([tool]), ensure([tool])]);
    expect(fetched).toBe(1);
    expect(first[0]?.exePath).toBe(second[0]?.exePath);
  });
});
