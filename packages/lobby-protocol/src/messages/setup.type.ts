/* @layer protocol @kind types */
import type { LobbyPlay, RaceForm } from '../protocol/play.type';

type GameRef = { id: string; version: string };

type SetupFact = { name: string; value: string };

type OptionValue = boolean | number | string | string[] | Record<string, unknown>;

type SetupOption = { name: string; value: OptionValue };

type SealedData = { sha256: string; size: number };

type LobbySetup = {
  game: GameRef;
  play: LobbyPlay;
  options: SetupOption[];
  facts: SetupFact[];
  form?: RaceForm;
  seed?: string;
  data?: SealedData;
};

type SetupData = SealedData & { fileId: string };

type SharedSetup = Omit<LobbySetup, 'data'> & { data?: SetupData };

export type { GameRef, LobbySetup, OptionValue, SealedData, SetupData, SetupFact, SetupOption, SharedSetup };
