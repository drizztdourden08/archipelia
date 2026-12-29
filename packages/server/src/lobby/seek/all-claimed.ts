/* @layer core @kind logic */
import type { LobbyRound } from '@archipelia/model';

const allClaimed = ({ commits, seekers, claims }: LobbyRound): boolean =>
  commits.every(({ member }) => seekers.every((seeker) => claims.some((claim) => claim.seeker === seeker && claim.hider === member && claim.answer !== false)));

export { allClaimed };
