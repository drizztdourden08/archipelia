/* @layer core @kind types */

type OptionTree = { value?: string; children: Map<string, OptionTree> };

export type { OptionTree };
