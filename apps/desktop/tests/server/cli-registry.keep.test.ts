/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { parseCommand } from '../../server/cli/parse-command';
import { CATALOG } from '../../server/cli/commands/commands.constants';
import { usageLines } from '../../server/cli/registry/usage-lines';
import { runCliIn } from './support/run-cli-in';

const run = (words: string[]) => runCliIn('/nowhere', words);

describe('K3 the command registry', { tags: ['critical'] }, () => {
  test('parses a value flag with a space or an equals sign and keeps repeated words positional', () => {
    expect(parseCommand(['remote', 'add', 'home', 'wss://h:1', '--pin', 'ab', '--token-file=/t'])).toEqual({
      name: 'remote', words: ['add', 'home', 'wss://h:1'], flags: { pin: 'ab', 'token-file': '/t' },
    });
    expect(parseCommand(['engine', 'list', '--json', '--server', 'home'])).toMatchObject({ flags: { json: '', server: 'home' } });
  });

  test('help renders from the registry, for all commands and for one group', async () => {
    const all = (await run(['help'])).out.join('\n');
    expect(all).toContain('archipelia-server');
    for (const info of CATALOG) expect(all).toContain(info.group === '' ? info.usage : `${info.group} ${info.usage}`);
    const group = await run(['help', 'engine']);
    expect(group.code).toBe(0);
    expect(group.out.join('\n')).toContain('engine install');
    expect(group.out.join('\n')).not.toContain('remote add');
    expect((await run(['help', 'nope'])).code).toBe(2);
  });

  test('an unknown command, group verb or flag is a plain message, the usage and exit 2', async () => {
    const group = await run(['engine', 'frob']);
    expect(group.code).toBe(2);
    expect(group.err[0]).toBe('Unknown command "engine frob".');
    expect(group.err.join('\n')).toContain('Usage: archipelia-server engine <command>');
    const flag = await run(['token', '--bogus']);
    expect(flag.code).toBe(2);
    expect(flag.err[0]).toContain('--bogus');
  });

  test('usage lines show value flags in both spellings', () => {
    const lines = usageLines(CATALOG).join('\n');
    expect(lines).toContain('--server <name>');
    expect(lines).toContain('--user-data=<folder>');
  });
});
