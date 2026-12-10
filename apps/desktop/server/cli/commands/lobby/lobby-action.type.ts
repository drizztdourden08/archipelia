/* @layer server @kind types */
import type { AdminLobby } from '@archipelia/model';

type LobbyAction = {
  name: string;
  summary: string;
  call: string;
  done: (name: string, lobby: AdminLobby) => string;
  confirm?: string;
};

export type { LobbyAction };
