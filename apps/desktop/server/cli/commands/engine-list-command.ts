/* @layer server @kind logic */
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { adminFirst } from '../target/admin-first';
import type { EngineOverview } from './engine.type';
import { printEngineOverview } from './print-engine-overview';

const engineListCommand: CommandSpec = {
  group: 'engine',
  name: 'list',
  usage: 'list',
  summary: 'show the installed engines and the Archipelago versions on offer',
  flags: [],
  run: async (context) => {
    const overview = await adminFirst(context, (client) => client.call('engine.list') as Promise<EngineOverview>, (core) => core.engine.overview());
    return emitResult(context, overview, () => printEngineOverview(context, overview));
  },
};

export { engineListCommand };
