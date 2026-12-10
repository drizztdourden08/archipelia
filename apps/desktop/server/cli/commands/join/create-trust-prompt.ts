/* @layer server @kind logic */
import { createInterface } from 'node:readline/promises';
import type { UntrustedHost } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { ANSWER_YES } from './join.constants';

const createTrustPrompt = (tty: boolean): ((host: UntrustedHost) => Promise<boolean>) | undefined => {
  if (!tty) return undefined;
  return async (host) => {
    const lines = createInterface({ input: process.stdin, output: process.stdout });
    try {
      return ANSWER_YES.test((await lines.question(`Trust ${host.host}:${host.port} and remember it? [y/N] `)).trim());
    } finally {
      lines.close();
    }
  };
};

export { createTrustPrompt };
