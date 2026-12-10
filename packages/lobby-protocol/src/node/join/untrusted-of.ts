/* @layer protocol @kind logic */
import type { UntrustedHost } from './join.type';

const untrustedOf = (error: unknown): UntrustedHost | undefined => {
  if (typeof error !== 'object' || error === null || !('untrusted' in error)) return undefined;
  return error.untrusted as UntrustedHost;
};

export { untrustedOf };
