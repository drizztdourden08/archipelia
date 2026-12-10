/* @layer server @kind logic */
import { GLOBAL_FLAGS } from '../cli.constants';
import type { CommandInfo } from '../cli.type';

const unknownFlags = (spec: CommandInfo, flags: Record<string, string>): string[] => {
  const known = new Set([...GLOBAL_FLAGS, ...spec.flags].map((flag) => flag.name));
  return Object.keys(flags).filter((name) => !known.has(name));
};

export { unknownFlags };
