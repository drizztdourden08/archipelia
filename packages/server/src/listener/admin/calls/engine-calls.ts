/* @layer core @kind logic */
import { currentTarget } from '@archipelia/engine';
import { ENGINE_JOB } from '@archipelia/model';
import { chooseEngine } from '../../../core/engine/choose-engine';
import type { AdminHandler } from '../admin.type';
import { adminParams } from '../admin-params';
import { withJobUpdates } from './with-job-updates';

const engineCalls: Record<string, AdminHandler> = {
  'engine.install': (deps, request, session) => {
    const params = adminParams(request);
    return withJobUpdates(deps, session, ENGINE_JOB, async () => {
      const choice = await chooseEngine(currentTarget(), async () => (await deps.tools.engine.overview()).feed, params.text('ap'), params.maybeText('python') ?? '');
      const result = await deps.tools.engine.install(choice);
      if (result.outcome === 'failed') throw new Error(result.error ?? 'the engine did not install');
      return deps.tools.engine.overview();
    });
  },
  'engine.switch': (deps, request, session) => {
    const id = adminParams(request).text('id');
    return withJobUpdates(deps, session, ENGINE_JOB, () => deps.tools.engine.switchTo(id));
  },
  'engine.remove': (deps, request, session) => {
    const id = adminParams(request).text('id');
    return withJobUpdates(deps, session, ENGINE_JOB, () => deps.tools.engine.remove(id));
  },
};

export { engineCalls };
