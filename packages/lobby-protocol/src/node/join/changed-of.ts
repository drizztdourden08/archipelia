/* @layer protocol @kind logic */
import type { ChangedHost } from './join.type';

const changedOf = (error: unknown): ChangedHost | undefined => {
  if (typeof error !== 'object' || error === null || !('changed' in error)) return undefined;
  return error.changed as ChangedHost;
};

export { changedOf };
