/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import { jobProgress } from '../../progress/job-progress';
import { INSTALL_TIMEOUT_MS } from '../engine.constants';
import { reportStep } from './report-step';
import type { EngineAction } from './up.type';

const applyEngine = async (client: AdminClient, context: CommandContext, plan: EngineAction): Promise<void> => {
  if (plan.action === 'use') {
    reportStep(context, 'engine', `Archipelago ${plan.ap} is the active engine.`);
    return;
  }
  if (plan.action === 'switch') {
    await client.call('engine.switch', { id: plan.id });
    reportStep(context, 'engine', `Switched to Archipelago ${plan.ap}.`);
    return;
  }
  reportStep(context, 'engine', `Installing Archipelago ${plan.ap}.`);
  const progress = jobProgress(client, context);
  try {
    await client.call('engine.install', { ap: plan.ap }, { timeoutMs: INSTALL_TIMEOUT_MS });
  } finally {
    progress.stop();
  }
  reportStep(context, 'engine', `Archipelago ${plan.ap} is installed.`);
};

export { applyEngine };
