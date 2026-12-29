/* @layer core @kind logic */
import type { StandingRow } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyMember } from '@archipelia/model';
import { UNKNOWN_BUILD_CODE } from '../lobby.constants';

const standingRowOf = (member: LobbyMember): StandingRow => {
  const { progress, timeMs, reportedAt, arrivedAt, state = 'waiting' } = member.racer ?? {};
  return {
    member: member.id,
    displayName: member.displayName,
    buildCode: member.buildCode ?? UNKNOWN_BUILD_CODE,
    state: member.admission === 'approved' ? state : 'removed',
    ...(progress === undefined ? {} : { progress }),
    ...(timeMs === undefined ? {} : { timeMs }),
    ...(reportedAt === undefined ? {} : { reportedAt }),
    ...(arrivedAt === undefined ? {} : { arrivedAt }),
  };
};

export { standingRowOf };
