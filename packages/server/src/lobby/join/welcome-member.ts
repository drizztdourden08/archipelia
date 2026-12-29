/* @layer core @kind logic */
import { createError } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import { raceOpening } from '../race/race-opening';
import type { MemberRef, Outcome } from '../lobby-service.type';
import { seekOpening } from '../seek/seek-opening';
import { needOf } from '../state/need-of';
import { setupMessage } from '../state/setup-message';
import { tableOpening } from '../table/table-opening';
import { welcomeOf } from '../state/welcome-of';
import { greetMember } from './greet-member';
import type { Welcoming } from './join-lobby.type';

const welcomeMember = async (ctx: LobbyContext, { lobby, member, token, hello, link, resumed, notices }: Welcoming): Promise<Outcome<MemberRef>> => {
  const ref = { lobbyId: lobby.id, memberId: member.id };
  const welcome = welcomeOf({ lobby, member, token, need: await needOf(ctx.deps.store, lobby, member), re: hello.seq, resumed, serverVersion: ctx.deps.serverVersion });
  const opening = [...setupMessage(lobby, member), ...raceOpening(lobby, member), ...seekOpening(lobby, member, ctx.now()), ...tableOpening(ctx, lobby, member.id)];
  await greetMember(ctx, ref, link, [welcome, ...opening, ...notices.map((notice) => createError(notice, { re: hello.seq, welcomed: true }))]);
  return { ok: true, value: ref };
};

export { welcomeMember };
