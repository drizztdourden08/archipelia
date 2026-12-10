/* @layer server @kind logic */
import { failAt } from './fail-at';
import { ENGINE_VERSION } from './multiworld.constants';

const readEngineSection = (value: unknown): string | undefined => {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !ENGINE_VERSION.test(value)) return failAt('engine', 'must be an Archipelago version in quotes, such as "0.6.8".');
  return value;
};

export { readEngineSection };
