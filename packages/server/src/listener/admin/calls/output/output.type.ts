/* @layer core @kind types */
type OutputKind = 'zip' | 'spoiler' | 'generate-log' | 'server-log' | 'save' | 'slot';

type OutputTarget = { name: string; kind: OutputKind; slot?: string; size?: number; bytes: () => Promise<Uint8Array | null> };

type OutputEntry = { name: string; kind: OutputKind; size: number; slot?: string };

type ChunkRange = { name: string; offset: number; length: number };

export type { ChunkRange, OutputEntry, OutputKind, OutputTarget };
