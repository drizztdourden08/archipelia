/* @layer tests @kind test */
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { DOMAIN } from '@archipelia/model';
import { ADMIN_TOKEN_FILE } from '@archipelia/server';
import { createNodeDomains } from '@archipelia/server/node';
import { parseCommand } from '../../server/cli/parse-command';
import { runCli } from '../../server/cli/run-cli';
import { resolveTarget } from '../../server/cli/target/resolve-target';
import { fingerprintOf } from '../../server/tls/fingerprint-of';
import { makeCertificate } from '../../server/tls/make-certificate';
import { subjectNames } from '../../server/tls/subject-names';
import { TLS_CERT_FILE } from '../../server/tls/tls.constants';
import { writeConfig } from './support/write-config';

const PIN = 'ab'.repeat(32);
let dir = '';
let config = '';

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'archipelia-remotes-'));
  config = join(dir, 'config');
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const run = async (words: string[]) => {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCli(parseCommand(words), {
    dataDir: dir, args: words, env: { XDG_CONFIG_HOME: config }, out: (line) => out.push(line), err: (line) => err.push(line),
  });
  return { code, out, err };
};

const writeToken = async (path: string) => {
  await mkdir(join(path, '..'), { recursive: true });
  await writeFile(path, 'secret-token\n');
};

describe('K4 saved remotes', { tags: ['critical'] }, () => {
  test('add copies the token beside remotes.json, list never prints it, remove deletes both', async () => {
    const source = join(dir, 'source-token');
    await writeToken(source);
    const added = await run(['remote', 'add', 'home', 'wss://example.org:38290', '--pin', PIN.toUpperCase(), '--token-file', source]);
    expect(added.code).toBe(0);
    const saved = JSON.parse(await readFile(join(config, 'archipelia', 'remotes.json'), 'utf8')) as Record<string, { pin: string; tokenFile: string }>;
    expect(saved.home?.pin).toBe(PIN);
    expect(saved.home?.tokenFile).toBe(join(config, 'archipelia', 'home.token'));
    if (process.platform !== 'win32') expect((await stat(saved.home?.tokenFile ?? '')).mode & 0o777).toBe(0o600);
    const listed = await run(['remote', 'list']);
    expect(listed.out.join('\n')).toContain('home');
    expect(listed.out.join('\n')).not.toContain('secret-token');
    expect((await run(['remote', 'remove', 'home'])).code).toBe(0);
    expect((await run(['remote', 'list'])).out[0]).toContain('No remote');
    expect((await run(['remote', 'remove', 'home'])).code).toBe(1);
  });

  test('add refuses a bad pin, a bad address and a missing flag', async () => {
    const source = join(dir, 'source-token');
    await writeToken(source);
    expect((await run(['remote', 'add', 'x', 'wss://example.org', '--pin', 'nothex', '--token-file', source])).code).toBe(1);
    expect((await run(['remote', 'add', 'x', 'http://example.org', '--pin', PIN, '--token-file', source])).code).toBe(1);
    expect((await run(['remote', 'add', 'x', 'wss://example.org'])).code).toBe(2);
  });
});

describe('K5 resolving the target', { tags: ['critical'] }, () => {
  const local = (flags: Record<string, string> = {}) => resolveTarget({ dataDir: dir, args: [], env: { XDG_CONFIG_HOME: config }, flags });

  test('with TLS off it is plain ws on loopback with the token from the data folder', async () => {
    await writeConfig(dir, 'port = 41234\n[tls]\nselfSigned = false\n');
    await writeToken(createNodeDomains(dir).domain(DOMAIN.server).path(ADMIN_TOKEN_FILE));
    expect(await local()).toMatchObject({ url: 'ws://127.0.0.1:41234', token: 'secret-token', local: true });
  });

  test('with the kept certificate it is wss with the pin of that certificate', async () => {
    await writeConfig(dir, 'port = 41235\n');
    const domain = createNodeDomains(dir).domain(DOMAIN.server);
    await writeToken(domain.path(ADMIN_TOKEN_FILE));
    const made = await makeCertificate(subjectNames());
    await mkdir(join(dir, 'Data', 'server', 'tls'), { recursive: true });
    await writeFile(join(dir, 'Data', 'server', TLS_CERT_FILE), made.cert);
    expect(await local()).toMatchObject({ url: 'wss://127.0.0.1:41235', pin: fingerprintOf(made.cert) });
  });

  test('a missing token file means no server, and a named remote uses its saved address', async () => {
    await writeConfig(dir, 'port = 41236\n');
    await expect(local()).rejects.toMatchObject({ code: 'no-server' });
    const source = join(dir, 'source-token');
    await writeToken(source);
    await run(['remote', 'add', 'far', 'wss://example.org:5', '--pin', PIN, '--token-file', source]);
    expect(await local({ server: 'far' })).toMatchObject({ url: 'wss://example.org:5', pin: PIN, token: 'secret-token', local: false });
    await expect(local({ server: 'ghost' })).rejects.toThrow('No remote is saved as "ghost"');
  });
});
