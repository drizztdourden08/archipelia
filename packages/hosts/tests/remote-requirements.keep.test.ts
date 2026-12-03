/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { ServerEntry, ServerSettings } from '@archipelia/model';
import { createRemoteHost } from '../src';
import { createFakeSsh } from './fake-ssh-session';

const server: ServerSettings = { hintCost: 10, releaseMode: 'auto', collectMode: 'auto', remainingMode: 'goal', autoShutdownMinutes: 0 };

const entry: ServerEntry = {
  id: 'srv', label: 'Box', host: 'box.example', port: 22, gamePort: 38281, apPath: '/srv/ap',
  auth: { kind: 'ssh-key', username: 'ap', keyPath: 'k' },
};

const hostWith = (fake: ReturnType<typeof createFakeSsh>) =>
  createRemoteHost({ entry, credentials: { privateKey: Buffer.from('k') }, onHostKey: () => true, connect: fake.connect, hostingTimeoutMs: 500, stopWaitSeconds: 1 });

const start = (host: ReturnType<typeof hostWith>) =>
  host.start({ sessionId: 'abc-1', sessionDir: 'C:/local/abc-1', seedFile: 'C:/local/abc-1/AP_9.zip', server });

const logOf = (host: ReturnType<typeof hostWith>) => {
  const out: string[] = [];
  host.onLog(({ text }) => out.push(text));
  return out;
};

const installs = (fake: ReturnType<typeof createFakeSsh>) => fake.calls.exec.filter((cmd) => cmd.includes('ModuleUpdate.py'));

describe('K2 I-192 requirements install once, never at room start', { tags: ['critical'] }, () => {
  test('the launch command sets SKIP_REQUIREMENTS_UPDATE=1', async () => {
    const fake = createFakeSsh();
    await start(hostWith(fake));
    const launch = fake.calls.exec.find((cmd) => cmd.includes('mkfifo')) ?? '';
    expect(launch).toContain('exec env SKIP_REQUIREMENTS_UPDATE=1 /srv/ap/.venv/bin/python -u /srv/ap/MultiServer.py');
  });

  test('the install runs once, logs, writes its marker, and is skipped when the marker matches', async () => {
    const first = createFakeSsh();
    const host = hostWith(first);
    const log = logOf(host);
    await start(host);
    expect(installs(first)).toHaveLength(1);
    expect(installs(first)[0]).toContain('/srv/ap/.venv/bin/python -u ModuleUpdate.py --yes');
    expect(first.calls.exec.some((cmd) => cmd.includes("printf '%s' 0.6.7 > /srv/ap/archipelia/requirements.version"))).toBe(true);
    expect(log.some((line) => line.includes('Installing the Archipelago requirements for 0.6.7'))).toBe(true);
    const second = createFakeSsh({ marker: '0.6.7' });
    const again = hostWith(second);
    const skipped = logOf(again);
    await start(again);
    expect(installs(second)).toHaveLength(0);
    expect(skipped).toContain('Archipelago requirements are already installed for 0.6.7.');
  });

  test('a failed install fails the start with a clear sentence, a log line, and launches nothing', async () => {
    const fake = createFakeSsh({ installCode: 1 });
    const host = hostWith(fake);
    const log = logOf(host);
    const sentence = 'Installing the Archipelago requirements failed. The room was not started. Check the log above, fix the server, then run again.';
    await expect(start(host)).rejects.toThrow(sentence);
    expect(log).toContain(sentence);
    expect(fake.calls.exec.some((cmd) => cmd.includes('mkfifo'))).toBe(false);
    expect(fake.calls.exec.some((cmd) => cmd.includes('requirements.version') && cmd.includes('printf'))).toBe(false);
  });
});
