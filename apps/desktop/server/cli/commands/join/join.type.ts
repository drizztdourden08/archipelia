/* @layer server @kind types */
import type { JoinEvent } from '@drizztdourden08/archipelia-lobby-protocol/node';

type JoinArgs = {
  address: string;
  code: string;
  yamlPath: string;
  apworlds: string[];
  name?: string;
  out: string;
  trust?: string;
  overwrite: boolean;
};

type YamlEntry = { path: string; name: string; game: string; sha256: string; bytes: Uint8Array };

type WorldEntry = { path: string; game: string; module: string; worldVersion: string; sha256: string; bytes: Uint8Array };

type JoinReport =
  | JoinEvent
  | { event: 'certificate'; host: string; port: number; sha256: string }
  | { event: 'room'; address: string; password: string | null }
  | { event: 'saved'; slot: string; path: string; size: number };

export type { JoinArgs, JoinReport, WorldEntry, YamlEntry };
