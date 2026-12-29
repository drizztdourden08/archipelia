/* @layer protocol @kind types */
import type { ClaimState, FindSource, HiderVerdict, RoundPhase } from '../protocol/seek.type';
import type { Signed } from './proof.type';

type RoundBegin = Signed & { type: 'round.begin'; seq?: number; hiders?: string[]; hideMs: number; seekMs?: number };

type RoundEnd = Signed & { type: 'round.end'; seq?: number };

type PlaceCommit = Signed & { type: 'place.commit'; seq?: number; round: number; commitment: string };

type PlaceReveal = Signed & { type: 'place.reveal'; seq?: number; round: number; place: string; salt: string };

type PlaceSeal = Signed & { type: 'place.seal'; seq?: number; round: number; place: string; x?: number; y?: number; done?: boolean };

type PlaceFound = { type: 'place.found'; round: number; hider: string; place: string };

type SeekFound = Signed & { type: 'seek.found'; seq?: number; round: number; hider: string; place?: string; x?: number; y?: number };

type SeekAnswer = Signed & { type: 'seek.answer'; seq?: number; round: number; seeker: string; found: boolean };

type ClaimRow = { seeker: string; hider: string; at: number; state: ClaimState };

type RoundState = {
  type: 'round.state';
  round: number;
  phase: RoundPhase;
  hiders: string[];
  seekers: string[];
  startedAt: number;
  hideEndsAt: number;
  seekEndsAt?: number;
  committed: string[];
  claims: ClaimRow[];
};

type HiderRow = { member: string; displayName: string; verdict: HiderVerdict; place?: string };

type FindRow = { seeker: string; hider: string; at: number; by: FindSource };

type PointsRow = { member: string; displayName: string; round: number; total: number };

type RoundResults = {
  type: 'round.results';
  round: number;
  startedAt: number;
  endedAt: number;
  hiders: HiderRow[];
  finds: FindRow[];
  points: PointsRow[];
};

export type {
  ClaimRow,
  FindRow,
  HiderRow,
  PlaceCommit,
  PlaceFound,
  PlaceReveal,
  PlaceSeal,
  PointsRow,
  RoundBegin,
  RoundEnd,
  RoundResults,
  RoundState,
  SeekAnswer,
  SeekFound,
};
