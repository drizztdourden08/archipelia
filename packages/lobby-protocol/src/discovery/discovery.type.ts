/* @layer protocol @kind types */
import type { LobbyPlay } from '../protocol/play.type';

type DiscoveryRecord = {
  name: string;
  id: string;
  protocol: number;
  ap: string;
  open: boolean;
};

type DiscoveryBeacon = Omit<DiscoveryRecord, 'ap'> & { ap?: string; play?: LobbyPlay[]; port: number };

type DiscoveryFailure = 'too-large' | 'not-json' | 'wrong-app' | 'malformed';

type DiscoveryParse<T extends { protocol: number }> =
  | { ok: true; record: T; compatible: boolean }
  | { ok: false; reason: DiscoveryFailure; detail: string };

export type { DiscoveryBeacon, DiscoveryFailure, DiscoveryParse, DiscoveryRecord };
