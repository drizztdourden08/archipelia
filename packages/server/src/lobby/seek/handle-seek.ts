/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import { placeCommitmentOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { broadcastRace } from '../race/broadcast-race';
import { applySeek } from './apply-seek';
import { foundNews } from './found-news';
import { roundNews } from './round-news';
import { scheduleRound } from './schedule-round';
import { RESCHEDULING_TYPES } from './seek.constants';
import type { SeekRequest } from './seek.type';
import { seekCommit } from './seek-commit';

const commitmentOf = (ref: MemberRef, message: SeekRequest): Promise<string> =>
  message.type === 'place.reveal' ? placeCommitmentOf({ round: message.round, member: ref.memberId, place: message.place, salt: message.salt }) : Promise.resolve('');

const handleSeek = async (ctx: LobbyContext, ref: MemberRef, message: SeekRequest): Promise<Failure | null> => {
  const commitment = await commitmentOf(ref, message);
  const now = ctx.now();
  const step = { message, now, commitment, connected: ctx.hub.connected(ref.lobbyId) };
  const { lobby, failure, moved } = await seekCommit(ctx, ref, step, (draft, member) => applySeek(draft, member, step));
  if (!lobby) return failure;
  ctx.publish(lobby);
  if (failure && !moved) return failure;
  broadcastRace(ctx, lobby, roundNews(lobby, now));
  for (const found of failure ? [] : foundNews(lobby, ref.memberId, message)) ctx.hub.send(ref, found);
  if (!failure && RESCHEDULING_TYPES.includes(message.type)) scheduleRound(ctx, lobby);
  return failure;
};

export { handleSeek };
