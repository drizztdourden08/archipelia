/* @layer core @kind logic */
import type { AdminTools } from '../listener.type';

const idle = (name: string) => () => Promise.reject(new Error(`this server has no ${name} tools`));

const noTools = (): AdminTools => ({
  engine: { overview: idle('engine'), install: idle('engine'), switchTo: idle('engine'), remove: idle('engine') },
  catalog: { install: idle('catalog'), packages: idle('catalog'), read: idle('catalog'), remove: idle('catalog') },
  installed: () => Promise.resolve([]),
  watchJobs: () => () => undefined,
  roomLog: { lines: () => Promise.resolve([]), watch: () => () => undefined },
});

export { noTools };
