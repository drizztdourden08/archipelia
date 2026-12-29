/* @layer core @kind logic */
import { checkClientVersion } from '@drizztdourden08/archipelia-lobby-protocol';
import { hashToken, newToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Lobby, LobbyMember, UploadTrust } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef, Outcome } from '../lobby-service.type';
import { MEMBER_ID_PREFIX } from '../lobby.constants';
import { isRaceRoom } from '../race/is-race-room';
import { raceAdmits } from '../race/race-admits';
import { seatRacer } from '../race/seat-racer';
import { isSeekRoom } from '../seek/is-seek-room';
import { rejected } from '../state/rejected';
import type { Admitted } from './admit-slots.type';
import { admitInDraft } from './admit-in-draft';
import { checkTrust } from './check-trust';
import { claimSeat } from './claim-seat';
import { clientMeta } from './client-meta';
import { memberFacts } from './member-facts';
import { seatPlayer } from './seat-player';
import { welcomeMember } from './welcome-member';
import { LOBBY_LOCKED } from './join.constants';
import type { JoinHello, JoinRequest } from './join-lobby.type';

const enter = (ctx: LobbyContext, draft: Lobby, hello: JoinHello, joined: { tokenHash: string; trust: UploadTrust }): Admitted => {
  if (draft.phase !== 'open' && !raceAdmits(draft, hello.host)) throw rejected(LOBBY_LOCKED);
  const { seat, openSeat } = claimSeat(draft, hello.seat);
  const facts = memberFacts(draft, hello);
  const member: LobbyMember = {
    id: `${MEMBER_ID_PREFIX}${draft.nextMember}`, kind: 'client', displayName: hello.player.displayName, ...(seat ? { seat } : {}), ...(openSeat ? { openSeat } : {}), client: clientMeta(hello), tokenHash: joined.tokenHash,
    admission: facts.host || draft.options.admission === 'open' ? 'approved' : 'pending', trust: joined.trust.level, ready: false, slots: [],
    joinedAt: ctx.now(), lastSeenAt: ctx.now(), ...facts,
  };
  draft.nextMember += 1;
  draft.members.push(member);
  if (isRaceRoom(draft)) return seatRacer(draft, member, hello);
  if (isSeekRoom(draft)) return seatPlayer(draft, member, hello);
  return admitInDraft(draft, member.id, { slots: hello.slots, worlds: hello.worlds, trust: joined.trust }, true);
};

const addMember = async (ctx: LobbyContext, { lobby, hello, link, assessed }: JoinRequest): Promise<Outcome<MemberRef>> => {
  const failure = lobby.engine ? checkClientVersion(lobby.engine.ap, hello) : null;
  if (failure) return { ok: false, failure };
  const trust = checkTrust(lobby, assessed);
  if (!trust.ok) return trust;
  const token = newToken();
  const tokenHash = hashToken(token);
  let notices: Admitted['notices'] = [];
  const saved = await ctx.book.commit(lobby.id, (draft) => {
    notices = enter(ctx, draft, hello, { tokenHash, trust: trust.value }).notices;
  });
  const member = saved.members.find((candidate) => candidate.tokenHash === tokenHash);
  if (!member) throw new Error('the new member was not saved');
  return welcomeMember(ctx, { lobby: saved, member, token, hello, link, resumed: false, notices });
};

export { addMember };
