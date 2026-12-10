/* @layer server @kind types */
type SettingEntry = { path: readonly string[]; value: unknown };

type SettingReader = (key: string, value: string) => SettingEntry[];

type WholeRange = { min: number; max: number };

export type { SettingEntry, SettingReader, WholeRange };
