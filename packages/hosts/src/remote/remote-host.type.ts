/* @layer core @kind types */
import type { ServerEntry, ServerSettings } from '@archipelia/model';
import type { RemoteLayout } from './remote-layout.type';
import type { SshSession, StreamHandle } from './remote.type';
import type { HostProbe } from './host-probe.type';
import type { createRedactingHub } from '../gg-host/redacting-hub';

type Run = { layout: RemoteLayout; systemd: boolean; tail?: StreamHandle };

type PlaceSeed = (ssh: SshSession, layout: RemoteLayout) => Promise<void>;

type RoomLaunch = {
  ssh: SshSession;
  current: Run;
  probe: HostProbe;
  server: ServerSettings;
  entry: ServerEntry;
  hub: ReturnType<typeof createRedactingHub>;
  timeoutMs: number;
};

export type { PlaceSeed, RoomLaunch, Run };
