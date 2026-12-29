/* @layer protocol @kind types */
import type { CLAIM_STATES, FIND_SOURCES, HIDER_VERDICTS, PICTURE_MIMES, PLACE_MODES, ROUND_PHASES, SEEK_OPTIONS } from './seek.constants';

type RoundPhase = (typeof ROUND_PHASES)[number];
type ClaimState = (typeof CLAIM_STATES)[number];
type HiderVerdict = (typeof HIDER_VERDICTS)[number];
type FindSource = (typeof FIND_SOURCES)[number];
type PictureMime = (typeof PICTURE_MIMES)[number];
type PlaceMode = (typeof PLACE_MODES)[number];
type SeekOptionName = keyof typeof SEEK_OPTIONS;
type SeekVisibility = Record<SeekOptionName, boolean>;

export type { ClaimState, FindSource, HiderVerdict, PictureMime, PlaceMode, RoundPhase, SeekOptionName, SeekVisibility };
