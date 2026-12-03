/* @layer core @kind types */
import type { HostTarget, Lobby, LobbyMember, SlotUpload } from '@archipelia/model';

type Participant = { member: LobbyMember; slot: SlotUpload };

type StartedRun = { lobby: Lobby; finished: Promise<Lobby> };

type RoomHostChoice = { target: HostTarget; roomHost: string; publicHost: string | undefined; reachedHost: string | undefined };

export type { Participant, RoomHostChoice, StartedRun };
