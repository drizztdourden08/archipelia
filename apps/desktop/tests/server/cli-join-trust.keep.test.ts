/* @layer tests @kind test */
import { beforeEach, describe, expect, test, vi } from 'vitest';

const changed = { kind: 'changed-certificate', host: 'play.example.com', port: 38290, sha256: 'cd'.repeat(32) };
const open = vi.hoisted(() => vi.fn());

vi.mock('@drizztdourden08/archipelia-lobby-protocol/node', () => ({
  openLobbyTransport: open,
  untrustedOf: () => undefined,
  changedOf: (error: unknown) => (error as { changed?: unknown }).changed,
}));

const { connectTrusted } = await import('../../server/cli/commands/join/connect-trusted');

const target = { secure: true, host: 'play.example.com', port: 38290 };
const failure = () => Object.assign(new Error('The server certificate changed.'), { changed });

const optionsOf = (trust: string | undefined) => ({ hosts: { find: vi.fn(), trust: vi.fn() }, trust, ask: undefined, report: vi.fn() });

beforeEach(() => {
  open.mockReset();
});

describe('J5 a changed host certificate', { tags: ['critical'] }, () => {
  test('a matching --trust replaces the stored pin and reconnects', async () => {
    open.mockRejectedValueOnce(failure()).mockResolvedValueOnce('transport');
    const options = optionsOf(changed.sha256.toUpperCase());
    await expect(connectTrusted(target, options)).resolves.toBe('transport');
    expect(options.hosts.trust).toHaveBeenCalledWith('play.example.com', 38290, changed.sha256);
  });

  test('without --trust it is refused and the pin stays', async () => {
    open.mockRejectedValueOnce(failure());
    const options = optionsOf(undefined);
    await expect(connectTrusted(target, options)).rejects.toThrow('certificate changed');
    expect(options.hosts.trust).not.toHaveBeenCalled();
  });

  test('a wrong --trust is refused and the pin stays', async () => {
    open.mockRejectedValueOnce(failure());
    const options = optionsOf('ab'.repeat(32));
    await expect(connectTrusted(target, options)).rejects.toThrow('not the one the host presents');
    expect(options.hosts.trust).not.toHaveBeenCalled();
  });
});
