/* @layer server @kind types */
import type { AdminLobby } from '@archipelia/model';

type RoomOutcome = { view: AdminLobby | null; address: string | null; problem: string | null };

export type { RoomOutcome };
