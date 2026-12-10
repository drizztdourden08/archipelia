/* @layer server @kind logic */
import { GLOBAL_FLAGS, SERVER_COMMAND } from '../cli.constants';
import type { CommandInfo } from '../cli.type';
import { columns } from './columns';
import { flagLabel } from './flag-label';

const commandUsage = (info: CommandInfo): string[] => {
  const flagRows = [...GLOBAL_FLAGS, ...info.flags].map((flag): [string, string] => [flagLabel(flag), flag.summary]);
  return [`Usage: ${SERVER_COMMAND} ${info.usage}`, '', info.summary, '', 'Options:', ...columns(flagRows)];
};

export { commandUsage };
