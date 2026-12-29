/* @layer core @kind logic */
import type { FindRow, FindSource, HiderVerdict } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyRound, LobbySeekClaim } from '@archipelia/model';
import type { RoundSettlement } from './seek.type';
import { verdictsOf } from './verdicts-of';

const sourceOf = (claim: LobbySeekClaim, verdict: HiderVerdict | undefined, place: string | undefined): FindSource | null => {
  if (verdict === 'unrevealed') return 'unrevealed';
  if (verdict !== 'revealed') return null;
  if (claim.place !== undefined && claim.place === place) return 'reveal';
  return claim.answer === true ? 'hider' : null;
};

const settleFinds = (round: LobbyRound): RoundSettlement => {
  const verdicts = verdictsOf(round);
  const finds: FindRow[] = [];
  for (const claim of round.claims) {
    const place = round.reveals.find((reveal) => reveal.member === claim.hider)?.place;
    const by = sourceOf(claim, verdicts.get(claim.hider), place);
    if (by) finds.push({ seeker: claim.seeker, hider: claim.hider, at: claim.at, by });
  }
  return { verdicts, finds: finds.sort((left, right) => left.at - right.at) };
};

export { settleFinds };
