/* @layer server @kind logic */
import { failAt } from './fail-at';

const VERSION = /^\d+(\.\d+){1,3}$/;

const readEngineSection = (value: unknown): string | undefined => {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !VERSION.test(value)) return failAt('engine', 'must be an Archipelago version in quotes, such as "0.6.8".');
  return value;
};

export { readEngineSection };
