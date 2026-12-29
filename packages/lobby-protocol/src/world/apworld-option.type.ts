/* @layer protocol @kind types */

type ApworldOptionRow = {
  key?: unknown;
  type?: unknown;
  displayName?: unknown;
  description?: unknown;
  default?: unknown;
  choices?: unknown;
  range?: unknown;
};

type ApworldOptionBase = { name: string; label: string; description?: string };

export type { ApworldOptionBase, ApworldOptionRow };
