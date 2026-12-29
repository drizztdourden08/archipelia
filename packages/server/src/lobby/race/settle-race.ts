/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import { broadcastRace } from './broadcast-race';
import { catchUp } from './catch-up';
import { closeRace } from './close-race';
import { LATE_PHASES } from './race.constants';
import { raceDone } from './race-done';
import { resultsMessage } from './results-message';

const settleRace = async (ctx: LobbyContext, lobbyId: string): Promise<void> => {
  const race = { closed: false };
  const lobby = await ctx.book.commit(lobbyId, (draft) => {
    catchUp(draft, ctx.now());
    race.closed = LATE_PHASES.includes(draft.phase) && raceDone(draft);
    if (race.closed) closeRace(draft, ctx.now());
  });
  ctx.publish(lobby);
  if (race.closed) broadcastRace(ctx, lobby, [resultsMessage(lobby)]);
};

export { settleRace };
