/* @layer server @kind types */
type OutputChunk = { data: string; offset: number; size: number; done: boolean };

type OutputDownload = { lobbyId: string; name: string; outPath: string; overwrite: boolean };

export type { OutputChunk, OutputDownload };
