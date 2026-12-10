/* @layer server @kind logic */
import { CREATE_SWITCH_PAIRS, CREATE_VALUE_FLAGS } from './lobby.constants';

const createPairs = (flags: Readonly<Record<string, string>>): string[] => [
  ...Object.entries(CREATE_VALUE_FLAGS).filter(([flag]) => flag in flags).map(([flag, key]) => `${key}=${flags[flag] ?? ''}`),
  ...Object.entries(CREATE_SWITCH_PAIRS).filter(([flag]) => flag in flags).map(([, pair]) => pair),
];

export { createPairs };
