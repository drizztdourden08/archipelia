/* @layer server @kind logic */
import { failAt } from './fail-at';
import { keyPath } from './key-path';

const readRecord = (value: unknown, path: string, allowed: readonly string[]): Record<string, unknown> => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return failAt(path, 'must be a mapping of keys and values.');
  const stray = Object.keys(value).find((key) => !allowed.includes(key));
  if (stray !== undefined) return failAt(keyPath(path, stray), `is not a known key. The keys here are ${allowed.join(', ')}.`);
  return value as Record<string, unknown>;
};

export { readRecord };
