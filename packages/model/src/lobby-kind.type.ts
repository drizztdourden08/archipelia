/* @layer core @kind types */

type LobbyPlayKind = 'together' | 'race';

type LobbyRoomKind = 'self' | 'archipelago' | 'game';

type LobbyKindChoice = { play: LobbyPlayKind; room: LobbyRoomKind };

type LobbyGameRef = { id: string; version: string };

type LobbySetupRecord = {
  game: LobbyGameRef;
  play: LobbyPlayKind;
  options: { name: string; value: boolean | number | string | string[] }[];
  facts: { name: string; value: string }[];
  data?: { sha256: string; size: number };
};

type LobbyBuildRule = 'any' | 'not-failed' | 'official';

export type { LobbyBuildRule, LobbyGameRef, LobbyKindChoice, LobbyPlayKind, LobbyRoomKind, LobbySetupRecord };
