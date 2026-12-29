/* @layer core @kind types */
import type { LiveRequest } from '../live/live.type';
import type { RaceRequest } from '../race/race.type';
import type { SeekRequest } from '../seek/seek.type';
import type { TableRequest } from '../table/table.type';

type PlayRequest = RaceRequest | SeekRequest | LiveRequest | TableRequest;

export type { PlayRequest };
