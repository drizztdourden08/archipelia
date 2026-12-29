/* @layer core @kind logic */
import type { Failure, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { rejected } from '../state/rejected';
import { applyReport } from './apply-report';
import { broadcastRace } from './broadcast-race';
import { closeRace } from './close-race';
import { phaseRefused } from './phase-refused';
import { raceCommit } from './race-commit';
import { raceDone } from './race-done';
import { reportAllowed } from './report-allowed';
import { resultsMessage } from './results-message';
import { signedFailure } from './signed-failure';
import { standingsMessages } from './standings-messages';

const handleReport = async (ctx: LobbyContext, ref: MemberRef, report: RaceReport): Promise<Failure | null> => {
  const { lobby, failure } = await raceCommit(ctx, ref, (draft, member) => {
    const unsigned = signedFailure(member, report);
    if (unsigned) throw rejected(unsigned);
    if (!reportAllowed(draft, member, report)) return phaseRefused(draft, `A ${report.kind} report`);
    applyReport(member, report, ctx.now());
    if (report.kind !== 'ready' && raceDone(draft)) closeRace(draft, ctx.now());
    return null;
  });
  if (!lobby) return failure;
  ctx.publish(lobby);
  if (failure || report.kind === 'ready') return failure;
  const results = lobby.phase === 'finished' ? [resultsMessage(lobby)] : [];
  broadcastRace(ctx, lobby, [...standingsMessages(lobby), ...results]);
  return null;
};

export { handleReport };
