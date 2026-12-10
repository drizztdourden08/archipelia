/* @layer server @kind types */
type GameWish = { kind: 'catalog'; apworld: string; version?: string } | { kind: 'file'; path: string };

type Multiworld = {
  name: string;
  engine?: string;
  settings: Record<string, unknown>;
  games: GameWish[];
  players: string[];
};

export type { GameWish, Multiworld };
