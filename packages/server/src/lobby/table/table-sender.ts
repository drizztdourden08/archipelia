/* @layer core @kind logic */
import { EVENTS_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef, Outcome } from '../lobby-service.type';
import { liveSender } from '../live/live-sender';
import { NO_EVENTS } from './table.constants';

const tableSender = async (ctx: LobbyContext, ref: MemberRef): Promise<Outcome<Lobby>> => {
  const sender = await liveSender(ctx, ref);
  if (!sender.ok) return sender;
  const member = sender.value.members.find((candidate) => candidate.id === ref.memberId);
  return member?.client?.capabilities.includes(EVENTS_CAPABILITY) === true ? sender : { ok: false, failure: NO_EVENTS };
};

export { tableSender };
