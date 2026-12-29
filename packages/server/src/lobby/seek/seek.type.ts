/* @layer core @kind types */
import type { FindRow, HiderVerdict, PlaceCommit, PlaceReveal, PlaceSeal, RoundBegin, RoundEnd, SeekAnswer, SeekFound } from '@drizztdourden08/archipelia-lobby-protocol';
import type { MemberOutcome } from '../state/member-commit.type';

type SeekRequest = RoundBegin | RoundEnd | PlaceCommit | PlaceReveal | PlaceSeal | SeekFound | SeekAnswer;

type SeekStep = { message: SeekRequest; now: number; commitment: string };

type RoundVerdicts = Map<string, HiderVerdict>;

type RoundSettlement = { verdicts: RoundVerdicts; finds: FindRow[] };

type SeekOutcome = MemberOutcome & { moved: boolean };

export type { RoundSettlement, RoundVerdicts, SeekOutcome, SeekRequest, SeekStep };
