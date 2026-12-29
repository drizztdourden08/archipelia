/* @layer core @kind logic */
import type { LobbyRound } from '@archipelia/model';
import type { RoundSettlement } from './seek.type';

const roundPoints = ({ hiders, seekers }: LobbyRound, { verdicts, finds }: RoundSettlement): Map<string, number> => {
  const points = new Map<string, number>([...hiders, ...seekers].map((member) => [member, 0]));
  const add = (member: string, amount: number) => points.set(member, (points.get(member) ?? 0) + amount);
  for (const hider of hiders) {
    const finders = finds.filter((find) => find.hider === hider);
    finders.forEach((find, rank) => add(find.seeker, Math.max(1, seekers.length - rank)));
    if (verdicts.get(hider) === 'revealed') add(hider, seekers.length - finders.length);
  }
  return points;
};

export { roundPoints };
