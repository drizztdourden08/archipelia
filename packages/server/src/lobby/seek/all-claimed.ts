/* @layer core @kind logic */
import type { LobbyRound } from '@archipelia/model';

const allClaimed = ({ commits, seekers, claims }: LobbyRound, connected: readonly string[]): boolean => {
  const present = seekers.filter((seeker) => connected.includes(seeker));
  if (seekers.length > 0 && present.length === 0) return commits.length === 0;
  return commits.every(({ member }) => present.every((seeker) => claims.some((claim) => claim.seeker === seeker && claim.hider === member && claim.answer !== false)));
};

export { allClaimed };
