/* @layer protocol @kind types */
import type { SetupOption, LobbySetup } from '../messages/setup.type';
import type { ArchipeliaWorld } from '../messages/world.type';
import type { RaceForm } from '../protocol/play.type';
import type { Failure } from '../protocol/protocol.type';
import type { SchemaProblem } from '../validate/validate.type';

type WorldCheck = { ok: true; world: ArchipeliaWorld } | { ok: false; problems: SchemaProblem[] };

type SetupFit = { ok: true; setup: LobbySetup } | { ok: false; failure: Failure };

type OptionsFill = { ok: true; options: SetupOption[] } | { ok: false; problem: string };

type FormPick = { ok: true; form?: RaceForm } | { ok: false; problem: string };

export type { FormPick, OptionsFill, SetupFit, WorldCheck };
