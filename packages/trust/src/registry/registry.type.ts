/* @layer core @kind types */

type ClientStatus = 'active' | 'revoked';

type GithubAttestationTrust = {
  method: 'github-attestation';
  repo: string;
  workflow: string;
  refs: string[];
  issuer: string;
};

type ClientTrust = GithubAttestationTrust;

type RegistryClient = {
  id: string;
  name: string;
  homepage: string;
  games: string[];
  status: ClientStatus;
  trust: ClientTrust;
};

type ReleaseKind = 'builds';

type RegistryRelease = { repo: string; repoId?: number; world: string; manifest: string; bundle: string; kind?: ReleaseKind };

type HostToolPlatform = 'win32' | 'linux' | 'darwin';

type HostToolAsset = { url: string; size: number; sha256: string };

type HostTool = {
  id: string;
  version: string;
  option: string;
  exe: string;
  assets: Partial<Record<HostToolPlatform, HostToolAsset>>;
};

type RegistryGame = {
  game: string;
  module: string;
  displayName: string;
  home: string;
  tags: string[];
  client: string;
  release: RegistryRelease;
  hostTools?: HostTool[];
};

type RegistryBlocked = { repoId: number; reason?: string };

type Registry = { format: 1; clients: RegistryClient[]; games: RegistryGame[]; blocked: RegistryBlocked[] };

export type { ClientStatus, ClientTrust, GithubAttestationTrust, HostTool, HostToolAsset, HostToolPlatform, Registry, RegistryBlocked, RegistryClient, RegistryGame, RegistryRelease, ReleaseKind };
