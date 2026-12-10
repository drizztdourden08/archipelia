/* @layer server @kind logic */
import { GLOBAL_FLAGS } from '../cli.constants';
import type { CommandInfo } from '../cli.type';

const valueFlagNames = (catalog: readonly CommandInfo[]): string[] =>
  [...GLOBAL_FLAGS, ...catalog.flatMap((info) => info.flags)].filter((flag) => flag.value !== undefined && !flag.inline).map((flag) => flag.name);

export { valueFlagNames };
