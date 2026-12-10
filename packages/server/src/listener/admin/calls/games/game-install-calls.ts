/* @layer core @kind logic */
import type { AdminHandler } from '../../admin.type';
import { gameSummary } from './game-summary';
import { installRequestOf } from './install-request-of';
import { withConsent } from './with-consent';

const gameInstallCalls: Record<string, AdminHandler> = {
  'game.install': async ({ tools }, request, session) => {
    const jobId = `game.install:${String(request.apworld ?? request.uploadId ?? request.kind)}`;
    const update = (stage: string, message: string) => session.emit({ type: 'job.update', jobId, stage, message });
    try {
      update('prepare', 'Reading the world');
      const wanted = await withConsent(tools, installRequestOf(request, session), request.acceptPackages === true);
      update('install', 'Installing the world and its packages');
      const installed = await tools.catalog.install(wanted);
      update('done', `${installed.game} ${installed.version} is installed`);
      return gameSummary(installed);
    } catch (error) {
      update('failed', error instanceof Error ? error.message : String(error));
      throw error;
    } finally {
      if (typeof request.uploadId === 'string') session.uploads.forget(request.uploadId);
    }
  },
};

export { gameInstallCalls };
