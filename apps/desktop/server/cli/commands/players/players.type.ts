/* @layer server @kind types */
type YamlFile = { name: string; text: string };

type NewSlot = { name: string; game: string; yaml: string };

type FilesReport = { ok: boolean; issues: string[]; slots: NewSlot[] };

type MemberAction = { name: string; summary: string; call: string; done: string; reason: boolean };

export type { FilesReport, MemberAction, NewSlot, YamlFile };
