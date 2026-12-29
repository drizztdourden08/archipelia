/* @layer core @kind types */
import type { Failure, IdentityProof, MemberRemove, RaceBegin, RaceCancel, RaceEnd, RaceLate, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';

type HostTool = RaceBegin | RaceCancel | RaceEnd | RaceLate | MemberRemove;

type RaceRequest = RaceReport | HostTool | IdentityProof;

type RaceChange = (draft: Lobby, member: LobbyMember) => Failure | null;

type RaceOutcome = { lobby: Lobby | null; failure: Failure | null };

export type { HostTool, RaceChange, RaceOutcome, RaceRequest };
