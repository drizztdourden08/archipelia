/* @layer core @kind logic */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import { REPORT_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyMember } from '@archipelia/model';
import { FINAL_REPORT_KINDS } from './race.constants';

const reportTooSoon = ({ racer }: LobbyMember, report: RaceReport, now: number): boolean => {
  if (FINAL_REPORT_KINDS.includes(report.kind) || racer?.arrivedAt === undefined) return false;
  return now - racer.arrivedAt < REPORT_MIN_INTERVAL_MS;
};

export { reportTooSoon };
