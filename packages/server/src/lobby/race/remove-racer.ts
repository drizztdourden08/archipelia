/* @layer core @kind logic */
import type { MemberRemove } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import { dismissMember } from '../member/dismiss-member';
import { activeMember } from '../state/active-member';
import { settleRace } from './settle-race';

const removeRacer = async (ctx: LobbyContext, lobbyId: string, { member, reason }: MemberRemove): Promise<void> => {
  if (!activeMember(await ctx.book.get(lobbyId), member)) return;
  const why = reason ? { reason } : {};
  await dismissMember(ctx, { lobbyId, memberId: member }, { admission: 'removed', ...why, message: { type: 'admission', state: 'removed', ...why } });
  await settleRace(ctx, lobbyId);
};

export { removeRacer };
