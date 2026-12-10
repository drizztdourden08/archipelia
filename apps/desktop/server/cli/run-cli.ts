/* @layer server @kind logic */
import { EXIT } from './cli.constants';
import type { CliContext, CommandContext, ParsedCommand } from './cli.type';
import { CATALOG, COMMANDS } from './commands/commands.constants';
import { findCommand } from './registry/find-command';
import { unknownFlags } from './registry/unknown-flags';
import { usageLines } from './registry/usage-lines';

const refuse = (context: CliContext, message: string, group?: string): number => {
  context.err(message);
  usageLines(CATALOG, group).forEach(context.err);
  return EXIT.usage;
};

const runCli = async (command: ParsedCommand, context: CliContext): Promise<number> => {
  const found = findCommand(COMMANDS, command);
  const group = CATALOG.some((info) => info.group === command.name) ? command.name : undefined;
  if (!found) {
    const label = group === undefined ? command.name : [command.name, command.words[0]].join(' ').trim();
    return refuse(context, `Unknown command "${label}".`, group);
  }
  const unknown = unknownFlags(found.spec, command.flags);
  if (unknown.length > 0) return refuse(context, `Unknown option --${unknown[0]} for "${command.name}".`, group);
  const full: CommandContext = { ...context, words: found.words, flags: command.flags, json: 'json' in command.flags, catalog: CATALOG };
  try {
    return await found.spec.run(full);
  } catch (error) {
    context.err(error instanceof Error ? error.message : String(error));
    return EXIT.failed;
  }
};

export { runCli };
