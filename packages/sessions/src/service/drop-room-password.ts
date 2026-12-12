/* @layer core @kind logic */
import type { Session } from '@archipelia/model';
import type { ServiceDeps } from './service-deps.type';

const dropRoomPassword = ({ runs }: ServiceDeps, update: (session: Session, patch: Partial<Session>) => Promise<Session>) =>
  async (id: string, passwordRef: string): Promise<void> => {
    const run = await runs.get(id);
    if (run?.snapshot.server.passwordRef !== passwordRef) return;
    const server = { ...run.snapshot.server };
    delete server.passwordRef;
    await update(run, { snapshot: { ...run.snapshot, server } });
  };

export { dropRoomPassword };
