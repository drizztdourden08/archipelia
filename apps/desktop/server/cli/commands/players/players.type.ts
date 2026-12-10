/* @layer server @kind types */
type YamlFile = { name: string; text: string };

type YamlSlot = { name: string; game: string; yaml: string };

type FilesReport = { ok: boolean; issues: string[]; slots: YamlSlot[] };

type YamlCheckReport = { ok: boolean; issues: { document: number; name?: string; message: string }[]; slots: YamlSlot[] };

type MemberAction = { name: string; summary: string; call: string; done: string; reason: boolean };

export type { FilesReport, MemberAction, YamlCheckReport, YamlFile, YamlSlot };
