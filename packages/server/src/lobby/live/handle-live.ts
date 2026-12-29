/* @layer core @kind logic */
import type { Failure, LiveFrame, LiveSend } from '@drizztdourden08/archipelia-lobby-protocol';
import { LIVE_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { liveReceivers } from './live-receivers';
import { liveRoundOf } from './live-round-of';
import { liveSender } from './live-sender';
import { roleSees } from './role-sees';

const handleLive = async (ctx: LobbyContext, ref: MemberRef, { data, place }: LiveSend): Promise<Failure | null> => {
  const sender = await liveSender(ctx, ref);
  if (!sender.ok) return sender.failure;
  const lobby = sender.value;
  const now = ctx.now();
  const round = liveRoundOf(lobby, now);
  if (!ctx.live.frame(ref, now) || !ctx.live.moveTo(ref, place, { now, limited: round !== null })) return null;
  const named = place !== undefined;
  const frame: LiveFrame = { type: 'live.frame', from: ref.memberId, data, ...(named ? { place } : {}) };
  for (const memberId of liveReceivers(ctx, lobby, { capability: LIVE_CAPABILITY, except: ref.memberId })) {
    const to = { lobbyId: lobby.id, memberId };
    if (named && ctx.live.placeOf(to) !== place) continue;
    if (!round || roleSees(round, ref.memberId, memberId, named)) ctx.hub.send(to, frame);
  }
  return null;
};

export { handleLive };
