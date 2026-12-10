/* @layer server @kind logic */
import type { FlagSpec } from '../cli.type';

const flagLabel = (flag: FlagSpec): string => {
  if (flag.value === undefined) return `--${flag.name}`;
  return flag.inline ? `--${flag.name}=${flag.value}` : `--${flag.name} ${flag.value}`;
};

export { flagLabel };
