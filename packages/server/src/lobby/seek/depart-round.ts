/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { endHidingWhenDone } from './end-hiding';
import { openRound } from './open-round';
import { settleRound } from './settle-round';
import { withdrawPlayer } from './withdraw-player';

const departRound = (draft: Lobby, player: string, now: number, connected: readonly string[]): void => {
  const round = openRound(draft);
  if (!round) return;
  withdrawPlayer(draft, player);
  endHidingWhenDone(draft, round, now);
  settleRound(draft, now, connected.filter((member) => member !== player));
};

export { departRound };
