/* @layer core @kind logic */
import type { HostLogLine } from '@archipelia/hosts';
import type { Lobby } from '@archipelia/model';
import { createRunTally } from '@archipelia/sessions';
import type { LobbyContext } from '../lobby-context.type';
import { broadcastRace } from '../race/broadcast-race';
import { closeRace } from '../race/close-race';
import { raceDone } from '../race/race-done';
import { resultsMessage } from '../race/results-message';
import { standingsMessages } from '../race/standings-messages';
import type { RoomTally } from './race-rooms.type';
import { settleRoomRacers } from './settle-room-racers';

const tallyMark = (tally: RoomTally): string => {
  const { checks, goals } = tally.snapshot();
  return JSON.stringify({ checks, goals });
};

const roomOf = (lobby: Lobby | undefined, sessionId: string) =>
  lobby?.phase === 'running' ? lobby.raceRooms?.find((candidate) => candidate.sessionId === sessionId) : undefined;

const settle = async (ctx: LobbyContext, lobbyId: string, sessionId: string, tally: RoomTally): Promise<void> => {
  if (!roomOf(await ctx.book.get(lobbyId), sessionId)) return;
  const lobby = await ctx.book.commit(lobbyId, (draft) => {
    const raceRoom = roomOf(draft, sessionId);
    if (!raceRoom) return;
    settleRoomRacers(draft, raceRoom, tally.snapshot(), ctx.now());
    if (raceDone(draft)) closeRace(draft, ctx.now());
  });
  ctx.publish(lobby);
  broadcastRace(ctx, lobby, [...standingsMessages(lobby), ...(lobby.phase === 'finished' ? [resultsMessage(lobby)] : [])]);
};

const createRaceRoomWatch = (ctx: LobbyContext) => {
  const tallies = new Map<string, RoomTally>();
  const tallyOf = (lobby: Lobby, sessionId: string): RoomTally | undefined => {
    const known = tallies.get(sessionId);
    if (known) return known;
    const raceRoom = lobby.raceRooms?.find((candidate) => candidate.sessionId === sessionId);
    if (!raceRoom) return undefined;
    const tally = createRunTally(raceRoom.racers.map(({ slot }) => slot));
    tallies.set(sessionId, tally);
    return tally;
  };
  return async (lobbyId: string, sessionId: string, line: HostLogLine): Promise<void> => {
    const lobby = await ctx.book.get(lobbyId);
    const tally = lobby ? tallyOf(lobby, sessionId) : undefined;
    if (!tally) return;
    const before = tallyMark(tally);
    tally.add(line);
    if (tallyMark(tally) !== before) await settle(ctx, lobbyId, sessionId, tally);
  };
};

export { createRaceRoomWatch };
