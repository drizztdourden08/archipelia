/* @layer testing @kind logic */
import type { StandingRow } from '../../messages/race.type';
import type { RaceMember } from './race.type';

const standingRowOf = (member: RaceMember): StandingRow => {
  const row: StandingRow = { member: member.id, displayName: member.displayName, buildCode: member.buildCode, state: member.state };
  if (member.progress !== undefined) row.progress = member.progress;
  if (member.timeMs !== undefined) row.timeMs = member.timeMs;
  if (member.reportedAt !== undefined) row.reportedAt = member.reportedAt;
  if (member.arrivedAt !== undefined) row.arrivedAt = member.arrivedAt;
  return row;
};

export { standingRowOf };
