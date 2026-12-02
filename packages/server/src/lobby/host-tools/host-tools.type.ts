/* @layer core @kind types */
import type { DataFiles } from '@archipelia/model';
import type { HostTool } from '@archipelia/trust';

type FetchBytes = (url: string) => Promise<Uint8Array>;

type HostToolPorts = { files: DataFiles; log?: (message: string) => void };

type HostToolDeps = { files: DataFiles; log: (message: string) => void; fetchBytes: FetchBytes; platform: string; offline: boolean; seedDir: string | undefined };

type UnpackedFile = { name: string; bytes: Uint8Array };

type ArchiveKind = 'zip' | 'tar.gz';

type ReadyHostTool = { tool: HostTool; exePath: string; dir: string };

type EnsureHostTools = (tools: HostTool[]) => Promise<ReadyHostTool[]>;

export type { ArchiveKind, EnsureHostTools, FetchBytes, HostToolDeps, HostToolPorts, ReadyHostTool, UnpackedFile };
