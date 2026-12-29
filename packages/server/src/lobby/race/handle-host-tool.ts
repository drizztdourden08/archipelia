/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { hostRaceRooms } from '../race-rooms/host-race-rooms';
import { rejected } from '../state/rejected';
import { applyHostTool } from './apply-host-tool';
import { broadcastRace } from './broadcast-race';
import { NOT_HOST } from './race.constants';
import { raceCommit } from './race-commit';
import type { HostTool } from './race.type';
import { removeRacer } from './remove-racer';
import { resultsMessage } from './results-message';
import { scheduleStart } from './schedule-start';
import { signedFailure } from './signed-failure';
import { startMessages } from './start-messages';

const announce = async (ctx: LobbyContext, lobby: Lobby, tool: HostTool): Promise<void> => {
  if (tool.type === 'member.remove') return removeRacer(ctx, lobby.id, tool);
  if (tool.type === 'race.end') broadcastRace(ctx, lobby, [resultsMessage(lobby)]);
  if (tool.type === 'race.begin' && lobby.phase === 'generating') {
    void hostRaceRooms(ctx, lobby);
    return;
  }
  if (tool.type === 'race.begin') {
    broadcastRace(ctx, lobby, startMessages(lobby));
    scheduleStart(ctx, lobby);
  }
};

const handleHostTool = async (ctx: LobbyContext, ref: MemberRef, tool: HostTool): Promise<Failure | null> => {
  const { lobby, failure } = await raceCommit(ctx, ref, (draft, member) => {
    const unsigned = signedFailure(member, tool);
    if (unsigned) throw rejected(unsigned);
    return member.host === true ? applyHostTool(draft, tool, ctx.now()) : NOT_HOST;
  });
  if (!lobby) return failure;
  ctx.publish(lobby);
  if (!failure) await announce(ctx, lobby, tool);
  return failure;
};

export { handleHostTool };
