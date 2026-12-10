/* @layer electron-main @kind types */
import type { SecretReader } from '@archipelia/hosts';
import type { Core, LobbyEndpoint, LobbyListen } from '@archipelia/server';
import type { ServerTarget } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LanEntry, LobbyServerOptions, LobbyServerState } from '../../src/lobbies/lobbies.type';
import type { AdminLobby, DataFiles } from '@archipelia/model';
import type { LobbyEvent } from '../../src/lobbies/lobbies.type';
import type { createLobbyServerStore } from './create-lobby-server-store';

type AdminChannel = {
  call: (type: string, params?: Record<string, unknown>) => Promise<unknown>;
  watch: (listener: (lobby: AdminLobby) => void) => () => void;
  close: () => void;
  alive: () => boolean;
};

type RegistryDeps = {
  local: AdminChannel;
  store: ReturnType<typeof createLobbyServerStore>;
  secrets: SecretReader;
  onLobby: (event: LobbyEvent) => void;
};

type LobbyServerDeps = {
  listen: (options: LobbyListen) => Promise<LobbyEndpoint>;
  files: DataFiles;
  automation: boolean;
  canStoreSecrets: () => boolean;
  lanHost: () => string;
  version: string;
  log: (message: string) => void;
};

type ListenerCell = {
  open: (options: LobbyServerOptions) => Promise<void>;
  close: () => Promise<void>;
  state: () => LobbyServerState;
  endpoint: () => LobbyEndpoint | undefined;
  failure: () => string | undefined;
};

type LanBrowserDeps = {
  automation: boolean;
  selfId: () => string | undefined;
  onChange: (servers: LanEntry[]) => void;
  log: (message: string) => void;
};

type LobbyServicesDeps = Omit<LobbyServerDeps, 'files'> & {
  core: Core;
  domain: (id: string) => DataFiles;
  secrets: SecretReader;
  onLobby: (event: LobbyEvent) => void;
  onLan: (servers: LanEntry[]) => void;
};

type KnownLobby = { id: string; host: string; port: number; sha256: string };

type KnownLobbies = {
  find: (target: ServerTarget) => Promise<string | undefined>;
  trust: (host: string, port: number, sha256: string) => Promise<void>;
};

type RemoteOptions = { url: string; token: string; certSha256?: string };

export type { AdminChannel, LanBrowserDeps, KnownLobbies, KnownLobby, ListenerCell, LobbyServerDeps, LobbyServicesDeps, RegistryDeps, RemoteOptions };
