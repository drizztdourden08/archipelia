/* @layer server @kind logic */
import type { ParsedCommand } from './cli.type';
import { CATALOG } from './commands/commands.constants';
import { readFlag } from './read-flag';
import { valueFlagNames } from './registry/value-flag-names';

const parseCommand = (argv: readonly string[], valueFlags: readonly string[] = valueFlagNames(CATALOG)): ParsedCommand => {
  const words: string[] = [];
  const flags: Record<string, string> = {};
  let index = 0;
  while (index < argv.length) {
    const arg = argv[index] ?? '';
    if (arg.startsWith('--')) {
      const read = readFlag(argv, index, valueFlags);
      flags[read.name] = read.value;
      index += read.used;
    } else {
      words.push(arg);
      index += 1;
    }
  }
  return { name: words[0] ?? 'start', words: words.slice(1), flags };
};

export { parseCommand };
