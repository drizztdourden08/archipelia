/* @layer core @kind logic */
import type { Session } from '@archipelia/model';
import type { ServiceDeps } from './service-deps.type';
import { createLiveTally } from '../run-end';

const historyTally = (deps: ServiceDeps, session: Session, history: string[]) => {
  const tally = createLiveTally(deps.files, session.id, (session.players ?? []).map((player) => player.name));
  history.forEach((line) => { tally.add(line); });
  return tally;
};

export { historyTally };
