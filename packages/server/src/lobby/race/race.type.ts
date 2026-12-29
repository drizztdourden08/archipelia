/* @layer core @kind types */
import type { IdentityProof, MemberRemove, RaceBegin, RaceCancel, RaceEnd, RaceLate, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';

type HostTool = RaceBegin | RaceCancel | RaceEnd | RaceLate | MemberRemove;

type RaceRequest = RaceReport | HostTool | IdentityProof;

export type { HostTool, RaceRequest };
