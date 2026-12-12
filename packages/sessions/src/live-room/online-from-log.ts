/* @layer core @kind logic */
import { clientCountsFromLog } from './client-counts-from-log';

const onlineFromLog = (lines: readonly string[]): Record<string, boolean> =>
  Object.fromEntries(Object.entries(clientCountsFromLog(lines)).map(([name, count]) => [name, count > 0]));

export { onlineFromLog };
