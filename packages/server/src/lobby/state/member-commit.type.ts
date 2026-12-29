/* @layer core @kind types */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';

type MemberChange = (draft: Lobby, member: LobbyMember) => Failure | null;

type MemberGuard = (draft: Lobby) => Failure | null;

type MemberOutcome = { lobby: Lobby | null; failure: Failure | null };

export type { MemberChange, MemberGuard, MemberOutcome };
