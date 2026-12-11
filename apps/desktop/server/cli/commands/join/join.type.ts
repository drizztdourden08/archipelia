/* @layer server @kind types */
import type { JoinEvent, KnownHosts, UntrustedHost } from '@drizztdourden08/archipelia-lobby-protocol/node';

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

type Book = Record<string, string>;

type ResumeTokens = {
  find: (key: string) => Promise<string | undefined>;
  save: (key: string, token: string) => Promise<void>;
  forget: (key: string) => Promise<void>;
};

type Line = (event: JoinReport) => string | undefined;

type Target = { address: string; code: string; rest: string[] };

type Saved = { slot: string; path: string; size: number };

type TrustOptions = {
  hosts: KnownHosts;
  trust: string | undefined;
  ask: ((host: UntrustedHost) => Promise<boolean>) | undefined;
  report: (event: JoinReport) => void;
};

export type { Book, JoinArgs, JoinReport, Line, ResumeTokens, Saved, Target, TrustOptions, WorldEntry, YamlEntry };
