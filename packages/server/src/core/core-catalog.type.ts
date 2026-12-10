/* @layer core @kind types */
import type { SandboxRunner } from '../sandbox/sandbox.type';
import type { CorePorts } from './core-ports.type';

type CoreCatalogDeps = {
  ports: CorePorts;
  games: ReturnType<CorePorts['domain']>;
  cache: ReturnType<CorePorts['domain']>;
  engineDir: () => Promise<string>;
  sandbox: () => Promise<SandboxRunner>;
};

export type { CoreCatalogDeps };
