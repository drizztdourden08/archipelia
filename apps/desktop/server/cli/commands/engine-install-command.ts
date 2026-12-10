/* @layer server @kind logic */
import { engineChoice } from '../../engine/engine-choice';
import { EXIT } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { jobProgress } from '../progress/job-progress';
import { adminFirst } from '../target/admin-first';
import { INSTALL_TIMEOUT_MS } from './engine.constants';

const engineInstallCommand: CommandSpec = {
  group: 'engine',
  name: 'install',
  usage: 'install <ap> [--python <version>]',
  summary: 'install an Archipelago version and make it the engine',
  flags: [{ name: 'python', value: '<version>', summary: 'the Python version to install with it' }],
  run: async (context) => {
    const ap = context.words[0];
    if (!ap) {
      context.err('Name the Archipelago version: engine install <ap> [--python <version>]');
      return EXIT.usage;
    }
    const python = context.flags.python ?? '';
    const result = await adminFirst(
      context,
      async (client) => {
        const progress = jobProgress(client, context);
        try {
          return await client.call('engine.install', { ap, ...(python ? { python } : {}) }, { timeoutMs: INSTALL_TIMEOUT_MS });
        } finally {
          progress.stop();
        }
      },
      async (core) => {
        const done = await core.engine.install(await engineChoice(core, ap, python));
        if (done.outcome === 'failed' || done.outcome === 'cancelled') throw new Error(`Archipelago ${ap} did not install: ${done.error ?? done.outcome}`);
        return done;
      },
    );
    return emitResult(context, result, () => context.out(`Archipelago ${ap} is installed.`));
  },
};

export { engineInstallCommand };
