/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { openRound } from './open-round';

const withdrawPlayer = (draft: Lobby, player: string): void => {
  const round = openRound(draft);
  if (!round) return;
  round.commits = round.commits.filter((commit) => commit.member !== player);
  round.reveals = round.reveals.filter((reveal) => reveal.member !== player);
  round.seekers = round.seekers.filter((seeker) => seeker !== player);
  round.claims = round.claims.filter((claim) => claim.seeker !== player);
};

export { withdrawPlayer };
