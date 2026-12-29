/* @layer core @kind types */
import type { DiscoveryBeacon } from '@drizztdourden08/archipelia-lobby-protocol';
import type { DiscoverySource, LanServer } from './browse.type';

type Sighting = { record: Omit<DiscoveryBeacon, 'port'>; host: string; port: number; compatible: boolean };

type TableEntry = Sighting & { expires: Partial<Record<DiscoverySource, number>> };

type ServerTableOptions = {
  now: () => number;
  onChange?: (servers: LanServer[]) => void;
};

export type { ServerTableOptions, Sighting, TableEntry };
