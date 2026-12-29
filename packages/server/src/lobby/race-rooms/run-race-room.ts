/* @layer core @kind logic */
import type { Lobby, LobbySetupRecord } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { roomFiles } from '../start/room-files';
import { roomOf } from '../start/room-of';
import { GENERATE_TIMEOUT_MS } from '../start/start.constants';
import { raceRoomTemplate } from './race-room-template';
import type { RaceRoomPlan, RaceRoomRecipe } from './race-rooms.type';
import { withRoomPort } from './with-room-port';

const runRaceRoom = (ctx: LobbyContext, lobby: Lobby & { setup: LobbySetupRecord }, plan: RaceRoomPlan, recipe: RaceRoomRecipe): Promise<void> => {
  const template = raceRoomTemplate(ctx, lobby, plan, recipe);
  return withRoomPort(ctx, template.host, async (host) => {
    const session = await ctx.deps.runner.run({ ...template, host }, { lobbyId: lobby.id, worlds: [], runtime: recipe.runtime, timeoutMs: GENERATE_TIMEOUT_MS });
    if (session.status !== 'hosting') throw new Error(session.error ?? `race room ${plan.index + 1} stopped before it hosted`);
    const zip = session.output ? await ctx.deps.runner.output.readBytes(`${session.id}/output/${session.output.zip}`) : null;
    const room = roomOf(session, session.snapshot.server.passwordRef, roomFiles(zip, plan.racers.map(({ slot }) => slot)));
    await ctx.book.commit(lobby.id, (draft) => {
      draft.raceRooms = [...(draft.raceRooms ?? []), { sessionId: session.id, game: recipe.archipelago.game, room, racers: plan.racers }];
    });
  });
};

export { runRaceRoom };
