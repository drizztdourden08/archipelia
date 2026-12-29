/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { openRound } from './open-round';
import { roundMode } from './round-mode';
import { MODE_REFUSALS, PLACE_MODE_MESSAGES } from './seek.constants';
import type { SeekRequest } from './seek.type';

const modeRefusal = (draft: Lobby, type: SeekRequest['type']): Failure | null => {
  const wanted = PLACE_MODE_MESSAGES[type];
  const round = openRound(draft);
  if (wanted === undefined || !round) return null;
  const mode = roundMode(round);
  return mode === wanted ? null : MODE_REFUSALS[mode];
};

export { modeRefusal };
