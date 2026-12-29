/* @layer core @kind logic */
import type { Lobby, LobbySetupRecord } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { broadcastRace } from '../race/broadcast-race';
import { raceOf } from '../race/race-of';
import { scheduleStart } from '../race/schedule-start';
import { startMessages } from '../race/start-messages';
import { failLobby } from '../start/fail-lobby';
import { installedWorld } from '../worlds/installed-world';
import { raceRoomPlans } from './race-room-plans';
import type { RaceRoomRecipe } from './race-rooms.type';
import { raceSeed } from './race-seed';
import { racerStarted } from './racer-started';
import { runRaceRoom } from './run-race-room';
import { stopRaceRooms } from './stop-race-rooms';

const recipeOf = async (ctx: LobbyContext, { engine, setup }: Lobby & { setup: LobbySetupRecord }): Promise<RaceRoomRecipe> => {
  const archipelago = (await installedWorld(ctx.deps, setup.game.id))?.archipelago;
  if (!archipelago) throw new Error(`the Archipelia world of ${setup.game.id} is not installed on this server`);
  const runtime = engine ? await ctx.deps.runner.runtimeFor(engine) : undefined;
  if (!runtime) throw new Error(`Archipelago ${engine?.ap ?? ''} is not installed on this server`);
  return { archipelago, runtime, seed: raceSeed(setup, archipelago.seedOption, Math.random) };
};

const beginCountdown = async (ctx: LobbyContext, lobbyId: string): Promise<void> => {
  const lobby = await ctx.book.commit(lobbyId, (draft) => {
    if (draft.phase !== 'generating') throw new Error(`the race is ${draft.phase}, not generating`);
    const race = raceOf(draft);
    draft.phase = 'countdown';
    draft.race = { ...race, startAt: ctx.now() + (race.countdownMs ?? 0) };
  });
  ctx.publish(lobby);
  for (const memberId of ctx.hub.connected(lobbyId)) {
    const started = await racerStarted(ctx, lobby, memberId);
    if (started) ctx.hub.send({ lobbyId, memberId }, started);
  }
  broadcastRace(ctx, lobby, startMessages(lobby));
  scheduleStart(ctx, lobby);
};

const runRaceRooms = async (ctx: LobbyContext, lobby: Lobby): Promise<void> => {
  const { setup } = lobby;
  if (!setup) throw new Error('the race has no setup');
  const withSetup = { ...lobby, setup };
  const recipe = await recipeOf(ctx, withSetup);
  const plans = raceRoomPlans(lobby);
  if (plans.length === 0) throw new Error('the race has no racers');
  for (const plan of plans) await runRaceRoom(ctx, withSetup, plan, recipe);
  await beginCountdown(ctx, lobby.id);
};

const hostRaceRooms = (ctx: LobbyContext, lobby: Lobby): Promise<void> =>
  runRaceRooms(ctx, lobby).catch(async (error: unknown) => {
    await stopRaceRooms(ctx, lobby.id);
    await failLobby(ctx, lobby.id, { stage: 'generate', message: error instanceof Error ? error.message : String(error) });
  });

export { hostRaceRooms };
