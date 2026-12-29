/* @layer core @kind logic */
import type { Lobby, LobbyRound } from '@archipelia/model';
import { roundPoints } from './round-points';
import { seekOf } from './seek-of';
import { settleFinds } from './settle-finds';

const closeRound = (draft: Lobby, round: LobbyRound, now: number): void => {
  const points = roundPoints(round, settleFinds(round));
  const scores = seekOf(draft).scores.map((score) => ({ ...score }));
  for (const [member, amount] of points) {
    const score = scores.find((candidate) => candidate.member === member);
    if (score) score.points += amount;
    else scores.push({ member, points: amount });
  }
  draft.seek = { round: { ...round, closedAt: now }, scores };
  draft.phase = 'open';
};

export { closeRound };
