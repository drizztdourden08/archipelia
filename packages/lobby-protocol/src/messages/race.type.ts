/* @layer protocol @kind types */
import type { RacerState, StandingsVisibility } from '../protocol/play.type';
import type { Signed } from './proof.type';

type Progress = { values: number[]; text?: string };

type ReportBase = Signed & { type: 'race.report'; seq?: number; at: number };

type RaceReport =
  | (ReportBase & { kind: 'ready'; ready: boolean })
  | (ReportBase & { kind: 'started' })
  | (ReportBase & { kind: 'progress'; progress: Progress })
  | (ReportBase & { kind: 'paused'; paused: boolean })
  | (ReportBase & { kind: 'finished'; timeMs: number; runHash: string })
  | (ReportBase & { kind: 'forfeit' });

type RaceBegin = Signed & { type: 'race.begin'; seq?: number; countdownMs: number; visibility: StandingsVisibility };

type RaceCancel = Signed & { type: 'race.cancel'; seq?: number };

type RaceEnd = Signed & { type: 'race.end'; seq?: number };

type RaceLate = Signed & { type: 'race.late'; seq?: number; allow: boolean };

type MemberRemove = Signed & { type: 'member.remove'; seq?: number; member: string; reason?: string };

type TimePing = { type: 'time.ping'; seq: number; sent: number };

type TimePong = { type: 'time.pong'; re: number; sent: number; server: number };

type RaceStart = { type: 'race.start'; at: number; countdownMs: number; visibility: StandingsVisibility };

type StandingRow = {
  member: string;
  displayName: string;
  buildCode?: string;
  state: RacerState;
  progress?: Progress;
  timeMs?: number;
  reportedAt?: number;
  arrivedAt?: number;
};

type RaceStandings = { type: 'race.standings'; visibility: StandingsVisibility; rows: StandingRow[] };

type ResultRow = StandingRow & { place: number | null; runHash?: string };

type RaceResults = { type: 'race.results'; startedAt: number; endedAt: number; rows: ResultRow[] };

export type {
  MemberRemove,
  Progress,
  RaceBegin,
  RaceCancel,
  RaceEnd,
  RaceLate,
  RaceReport,
  RaceResults,
  RaceStandings,
  RaceStart,
  ResultRow,
  StandingRow,
  TimePing,
  TimePong,
};
