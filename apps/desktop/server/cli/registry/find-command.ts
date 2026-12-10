/* @layer server @kind logic */
import type { CommandInfo, ParsedCommand } from '../cli.type';

import type { Found } from './registry.type';

const findCommand = <T extends CommandInfo>(catalog: readonly T[], command: ParsedCommand): Found<T> | undefined => {
  const single = catalog.find((spec) => spec.group === '' && spec.name === command.name);
  if (single) return { spec: single, words: command.words };
  const [verb = '', ...rest] = command.words;
  const grouped = catalog.find((spec) => spec.group === command.name && spec.name === verb);
  return grouped ? { spec: grouped, words: rest } : undefined;
};

export { findCommand };
