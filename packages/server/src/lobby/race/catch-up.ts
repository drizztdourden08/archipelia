/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { raceOf } from './race-of';

const catchUp = (draft: Lobby, now: number): void => {
  const { startAt } = raceOf(draft);
  if (draft.phase === 'countdown' && startAt !== undefined && now >= startAt) draft.phase = 'running';
};

export { catchUp };
