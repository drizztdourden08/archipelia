/* @layer core @kind types */
type Identity = { name: string; game: string; options: Record<string, unknown> };

type YamlSlot = { name: string; game: string; yaml: string };

type DocumentCheck = { name?: string; issues: string[]; slot?: YamlSlot };

type YamlIssue = { document: number; name?: string; message: string };

type YamlReport = { ok: boolean; issues: YamlIssue[]; slots: YamlSlot[] };

export type { DocumentCheck, Identity, YamlIssue, YamlReport, YamlSlot };
