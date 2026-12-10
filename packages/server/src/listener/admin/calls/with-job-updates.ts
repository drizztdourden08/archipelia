/* @layer core @kind logic */
import type { AdminSession } from '../admin.type';
import type { AdminDeps } from '../../listener.type';

const withJobUpdates = async <T>(deps: AdminDeps, session: AdminSession, jobId: string, work: () => Promise<T>): Promise<T> => {
  const stop = deps.tools.watchJobs((update) => {
    if (update.jobId === jobId) session.emit({ type: 'job.update', ...update });
  });
  try {
    return await work();
  } finally {
    stop();
  }
};

export { withJobUpdates };
