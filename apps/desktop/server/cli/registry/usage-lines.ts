/* @layer server @kind logic */
import { GLOBAL_FLAGS, SERVER_COMMAND, SETTINGS_NOTE } from '../cli.constants';
import type { CommandInfo, FlagSpec } from '../cli.type';
import type { Row } from './registry.type';

const columns = (rows: readonly Row[]): string[] => {
  const width = Math.max(0, ...rows.map(([left]) => left.length));
  return rows.map(([left, right]) => `  ${left.padEnd(width)}  ${right}`);
};

const flagLabel = (flag: FlagSpec): string => {
  if (flag.value === undefined) return `--${flag.name}`;
  return flag.inline ? `--${flag.name}=${flag.value}` : `--${flag.name} ${flag.value}`;
};

const commandRow = (info: CommandInfo): Row => [info.group === '' ? info.usage : `${info.group} ${info.usage}`, info.summary];

const usageLines = (catalog: readonly CommandInfo[], group?: string): string[] => {
  const shown = group === undefined ? catalog : catalog.filter((info) => info.group === group);
  const head = group === undefined ? `Usage: ${SERVER_COMMAND} [command] [options]` : `Usage: ${SERVER_COMMAND} ${group} <command> [options]`;
  const flagRows = [...GLOBAL_FLAGS, ...shown.flatMap((info) => info.flags)].map((flag): Row => [flagLabel(flag), flag.summary]);
  const lines = [head, '', 'Commands:', ...columns(shown.map(commandRow)), '', 'Options:', ...columns(flagRows)];
  return group === undefined ? [...lines, '', ...SETTINGS_NOTE] : lines;
};

export { columns, flagLabel, usageLines };
