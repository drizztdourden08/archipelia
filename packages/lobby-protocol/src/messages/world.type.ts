/* @layer protocol @kind types */
import type { LobbyPlay, LobbyRoom, RaceForm, ReportFieldKind } from '../protocol/play.type';
import type { BuildListRef } from './proof.type';

type OptionBase = { name: string; label: string; description?: string; group?: string };

type ToggleOption = OptionBase & { kind: 'toggle'; default: boolean };

type OptionChoice = { value: string; label: string };

type ChoiceOption = OptionBase & { kind: 'choice'; choices: OptionChoice[]; default: string };

type RangeOption = OptionBase & { kind: 'range'; min: number; max: number; step?: number; default: number };

type TextOption = OptionBase & { kind: 'text'; maxLength: number; default: string };

type SetOption = OptionBase & { kind: 'set'; choices: OptionChoice[]; default: string[] };

type DictOption = OptionBase & { kind: 'dict'; default: Record<string, unknown> };

type OptionDefinition = ToggleOption | ChoiceOption | RangeOption | TextOption | SetOption | DictOption;

type FactDeclaration = { name: string; label: string; description?: string };

type ReportField = { index: number; label: string; kind: ReportFieldKind; max?: number };

type RaceFinish = { label: string; description?: string };

type PlayOffer = {
  play: LobbyPlay;
  rooms: LobbyRoom[];
  options?: OptionDefinition[];
  reports: ReportField[];
  forms?: RaceForm[];
  finish?: RaceFinish;
};

type ArchipelagoPart = { game: string };

type ApworldRef = { folder: string; version: string };

type ArchipeliaWorld = {
  format: number;
  game: { id: string; name: string; version: string };
  protocol: { versions: number[]; capabilities: string[] };
  plays: PlayOffer[];
  facts: FactDeclaration[];
  archipelago?: ArchipelagoPart;
  apworld?: ApworldRef;
  data?: { label: string; maxBytes: number };
  builds?: BuildListRef;
};

export type {
  ApworldRef,
  ArchipelagoPart,
  ArchipeliaWorld,
  ChoiceOption,
  DictOption,
  FactDeclaration,
  OptionChoice,
  OptionDefinition,
  PlayOffer,
  RaceFinish,
  RangeOption,
  ReportField,
  SetOption,
  TextOption,
  ToggleOption,
};
