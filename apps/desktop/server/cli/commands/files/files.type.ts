/* @layer server @kind types */
type OutputEntry = { name: string; kind: string; size: number; slot?: string };

type FileRequest = { kind: string; slot?: string; out?: string; overwrite: boolean };

export type { FileRequest, OutputEntry };
