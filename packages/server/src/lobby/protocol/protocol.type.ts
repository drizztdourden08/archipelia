/* @layer core @kind types */
import type { LiveRequest } from '../live/live.type';
import type { RaceRequest } from '../race/race.type';
import type { SeekRequest } from '../seek/seek.type';

type PlayRequest = RaceRequest | SeekRequest | LiveRequest;

export type { PlayRequest };
