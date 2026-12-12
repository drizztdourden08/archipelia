/* @layer tests @kind test */
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { writeSessionSettings } from '../src/local/write-session-settings';

const settingsOf = async (password?: string) => {
  const dir = await mkdtemp(join(tmpdir(), 'archipelia-settings-'));
  try {
    return await readFile(await writeSessionSettings(dir, password), 'utf8');
  } finally {
    await rm(dir, { recursive: true });
  }
};

describe('K1 I-229 a room has a player password only when the owner set one', { tags: ['critical'] }, () => {
  test('no owner password starts the room with no player password', async () => {
    expect(await settingsOf()).toBe('server_options:\n  password: null\n');
    expect(await settingsOf('')).toBe('server_options:\n  password: null\n');
  });

  test('an owner password is kept as given', async () => {
    expect(await settingsOf('hunter2')).toBe('server_options:\n  password: "hunter2"\n');
  });
});
