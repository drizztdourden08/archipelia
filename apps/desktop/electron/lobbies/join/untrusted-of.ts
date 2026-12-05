/* @layer electron-main @kind logic */
import type { UntrustedCertificate } from '../../../src/lobbies/lobbies.type';

const untrustedOf = (error: unknown): UntrustedCertificate | undefined => {
  if (typeof error !== 'object' || error === null || !('untrusted' in error)) return undefined;
  return error.untrusted as UntrustedCertificate;
};

export { untrustedOf };
