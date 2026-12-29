/* @layer core @kind types */

type LobbyPlayKind = 'together' | 'race' | 'seek';

type LobbyRoomKind = 'self' | 'archipelago' | 'game';

type LobbyKindChoice = { play: LobbyPlayKind; room: LobbyRoomKind };

type LobbyRaceForm = 'own-copy' | 'shared';

type LobbyGameRef = { id: string; version: string };

type LobbySetupRecord = {
  game: LobbyGameRef;
  play: LobbyPlayKind;
  options: { name: string; value: boolean | number | string | string[] | Record<string, unknown> }[];
  facts: { name: string; value: string }[];
  form?: LobbyRaceForm;
  seed?: string;
  data?: { sha256: string; size: number };
};

type LobbyBuildRule = 'any' | 'not-failed' | 'official';

export type { LobbyBuildRule, LobbyGameRef, LobbyKindChoice, LobbyPlayKind, LobbyRaceForm, LobbyRoomKind, LobbySetupRecord };
