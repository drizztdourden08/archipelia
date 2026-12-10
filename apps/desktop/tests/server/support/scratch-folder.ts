/* @layer tests @kind test */
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach } from 'vitest';

const scratchFolder = (prefix: string): { dir: string } => {
  const box = { dir: '' };
  beforeEach(async () => {
    box.dir = await mkdtemp(join(tmpdir(), prefix));
  });
  afterEach(async () => {
    await rm(box.dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });
  return box;
};

export { scratchFolder };
