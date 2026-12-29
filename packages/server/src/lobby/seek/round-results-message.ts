/* @layer core @kind logic */
import type { RoundResults } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyRound } from '@archipelia/model';
import { roundPoints } from './round-points';
import { seekOf } from './seek-of';
import { settleFinds } from './settle-finds';

const roundResultsMessage = (lobby: Lobby, round: LobbyRound): RoundResults => {
  const nameOf = (member: string) => lobby.members.find((candidate) => candidate.id === member)?.displayName ?? member;
  const settlement = settleFinds(round);
  const points = roundPoints(round, settlement);
  const { scores } = seekOf(lobby);
  return {
    type: 'round.results',
    round: round.number,
    startedAt: round.startedAt,
    endedAt: round.closedAt ?? round.startedAt,
    hiders: round.hiders.map((member) => {
      const place = round.reveals.find((reveal) => reveal.member === member)?.place;
      return { member, displayName: nameOf(member), verdict: settlement.verdicts.get(member) ?? 'absent', ...(place === undefined ? {} : { place }) };
    }),
    finds: settlement.finds,
    points: [...points].map(([member, amount]) => ({ member, displayName: nameOf(member), round: amount, total: scores.find((score) => score.member === member)?.points ?? amount })),
  };
};

export { roundResultsMessage };
