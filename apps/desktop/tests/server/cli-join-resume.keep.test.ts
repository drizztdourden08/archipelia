/* @layer tests @kind test */
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { createResumeTokens } from '../../server/cli/commands/join/create-resume-tokens';

let dir = '';

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'cli-join-resume-'));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

describe('J4 the join command resumes the member it created', { tags: ['critical'] }, () => {
  const file = () => join(dir, 'archipelia', 'resume-tokens.json');

  test('a token is kept per lobby and found again by the next join', async () => {
    const tokens = createResumeTokens({ env: { XDG_CONFIG_HOME: dir } });
    expect(await tokens.find('host:38290/K7QM4XT2')).toBeUndefined();
    await tokens.save('host:38290/K7QM4XT2', 'tok-a');
    await tokens.save('host:38290/ZZZZ9999', 'tok-b');
    expect(await tokens.find('host:38290/K7QM4XT2')).toBe('tok-a');
    expect(await tokens.find('host:38290/ZZZZ9999')).toBe('tok-b');
    expect((await stat(file())).isFile()).toBe(true);
  });

  test('a refused resume is forgotten and the other lobbies stay', async () => {
    const tokens = createResumeTokens({ env: { XDG_CONFIG_HOME: dir } });
    await tokens.save('a/1', 'one');
    await tokens.save('b/2', 'two');
    await tokens.forget('a/1');
    await tokens.forget('missing/0');
    expect(JSON.parse(await readFile(file(), 'utf8'))).toEqual({ 'b/2': 'two' });
  });

  test('a broken file is treated as empty and rewritten', async () => {
    const tokens = createResumeTokens({ env: { XDG_CONFIG_HOME: dir } });
    await tokens.save('a/1', 'one');
    await writeFile(file(), '{nope');
    expect(await tokens.find('a/1')).toBeUndefined();
    await tokens.save('a/1', 'again');
    expect(await tokens.find('a/1')).toBe('again');
  });
});
