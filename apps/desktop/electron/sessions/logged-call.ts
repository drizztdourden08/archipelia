/* @layer electron-main @kind logic */
import type { MainLog } from './sessions.type';

const reasonOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const loggedCall = <T,>(log: MainLog, what: string, work: () => Promise<T>): Promise<T> =>
  Promise.resolve().then(work).catch((error: unknown) => {
    log(`${what}: ${reasonOf(error)}`, 'error');
    throw error;
  });

export { loggedCall };
