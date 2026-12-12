/* @layer tests @kind test */
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import type { ServerHost } from '@drizztdourden08/brock-electron/server';
import { connectWebSocket } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import type { CoreDomains } from '../../src';
import { ADMIN_TOKEN_FILE, startCore } from '../../src';
import { createNodeDomains, createNodeRest } from '../../src/node';
import { replies } from '../replies';

describe('the embedded server writes the admin token when it listens', { tags: ['critical'] }, () => {
  test('the token file exists after listen and the admin route accepts it', async () => {
    const dataDir = await mkdtemp(join(tmpdir(), 'archipelia-embedded-token-'));
    const domains = createNodeDomains(dataDir);
    const host: ServerHost<CoreDomains> = { dataDir, args: [], log: () => undefined, domains };
    const started = startCore(host, createNodeRest(host, { automation: true }));
    try {
      const endpoint = await started.listen({ port: 0, mode: 'off' });
      const token = (await readFile(domains.domain('server').path(ADMIN_TOKEN_FILE), 'utf8')).trim();
      expect(token.length).toBeGreaterThan(0);
      const transport = await connectWebSocket(`ws://127.0.0.1:${endpoint.port}/archipelia/admin`);
      const take = replies(transport);
      transport.send(JSON.stringify({ type: 'admin.hello', seq: 1, token }));
      await take('admin.welcome');
      transport.close();
    } finally {
      await started.stop();
      await rm(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }
  });
});
