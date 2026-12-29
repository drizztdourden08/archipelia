/* @layer core @kind logic */
import type { Failure, SeekFound } from '@drizztdourden08/archipelia-lobby-protocol';
import { CLAIM_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember, LobbySeekClaim } from '@archipelia/model';
import { judgeFind } from './judge-find';
import { roundAt } from './round-at';
import { roundMode } from './round-mode';
import { NOT_COMMITTED, NOT_SEEKER, TOO_SOON } from './seek.constants';

const claimFound = (draft: Lobby, member: LobbyMember, message: SeekFound, now: number): Failure | null => {
  const { round: number, hider, place } = message;
  const round = roundAt(draft, number, ['seeking'], now);
  if ('code' in round) return round;
  if (!round.seekers.includes(member.id)) return NOT_SEEKER;
  if (!round.commits.some((commit) => commit.member === hider)) return NOT_COMMITTED;
  if (round.claims.some((claim) => claim.seeker === member.id && now - claim.at < CLAIM_MIN_INTERVAL_MS)) return TOO_SOON;
  const isSame = (claim: LobbySeekClaim) => claim.seeker === member.id && claim.hider === hider;
  if (round.claims.some((claim) => isSame(claim) && claim.answer === true)) return null;
  const others = round.claims.filter((claim) => !isSame(claim));
  const judged = roundMode(round) === 'seal' ? { answer: judgeFind(round, hider, message) } : {};
  round.claims = [...others, { seeker: member.id, hider, at: now, ...(place === undefined ? {} : { place }), ...judged }];
  return null;
};

export { claimFound };
