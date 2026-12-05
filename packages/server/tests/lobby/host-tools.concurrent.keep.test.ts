/* @layer tests @kind test */
import { createHash } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import { strToU8, zipSync } from 'fflate';
import type { HostTool } from '@archipelia/trust';
import { createHostTools } from '../../src/lobby/host-tools/create-host-tools';
import { memory } from './memory-files';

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
