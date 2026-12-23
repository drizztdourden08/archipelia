/* @layer core @kind logic */
import { createCatalogService } from '@archipelia/catalog';
import { DOMAIN } from '@archipelia/model';
import type { CoreCatalogDeps } from './core-catalog.type';
import { isOffline, offlineFetch } from '../offline';

const createCoreCatalog = ({ ports, games, cache, engineDir, sandbox }: CoreCatalogDeps) => {
  const toolFiles = ports.domain(DOMAIN.tools);
  return createCatalogService({
    games, cache, engineDir, ...(isOffline() ? { fetch: offlineFetch } : {}), build: ports.build, buildSandbox: sandbox, githubToken: ports.environment?.githubToken,
    tools: { dir: () => Promise.resolve(toolFiles.dir()), run: ports.tool }, log: (message) => ports.log(message),
  });
};

export { createCoreCatalog };
