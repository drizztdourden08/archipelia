/* @layer core @kind logic */
import type { CatalogEntry, InstalledGame } from '@archipelia/model';
import { readRuntime, withGithubToken } from '@archipelia/engine';
import { readCatalog } from '../read-catalog';
import { trustRoot as trustRootOf } from '../first-party/trust-root';
import { fitEntries } from '../first-party/fit-entries';
import { readFirstParty } from '../first-party/read-first-party';
import { createReady } from '../ready/create-ready';
import { readInstalled } from '../install/read-installed';
import { assembleLatest } from './assemble-latest';
import { assertRepoAccepted } from './assert-repo-accepted';
import { installFromFile } from '../install/install-from-file';
import { installOfficial } from '../install/install-official';
import type { PackagePreview } from '../install/package-preview.type';
import { previewFilePackages } from '../install/preview-file-packages';
import { previewWorldPackages } from '../install/preview-world-packages';
import { installWorld } from '../install/install-world';
import { withTempFile } from '../install/with-temp-file';
import { removeWorld } from '../install/remove-world';
import { createEnricher } from '../enrich/create-enricher';
import { createEnrichEntry } from '../enrich/create-enrich-entry';
import { officialEntries } from '../official/official-entries';
import { createSourceService } from '../source/create-source-service';
import { wheelIdsOf } from '../wheel/wheel-ids-of';
import { consentOf } from './consent-of';
import { createWorldInfo } from './create-world-info';
import { withListedGuides } from '../official/with-listed-guides';
import type { CatalogServiceDeps, CatalogView, InstallRequest, Latest } from './catalog-service.type';
import { CACHE_DIR } from './catalog-service.constants';
import { viewOf } from './view-of';
import { createReleasePort } from './create-release-port';
import { raiseLatest } from './raise-latest';
import { createReleaseReader } from '../versions/create-release-reader';

const createCatalogService = ({ games: files, cache, engineDir, fetch: givenFetch, githubToken, trustRoot, build, buildSandbox, tools, log }: CatalogServiceDeps) => {
  const fetchFn = githubToken ? withGithubToken(givenFetch ?? fetch, githubToken) : givenFetch;
  let latest: Latest | undefined;
  let pending: Promise<Latest> | undefined;
  const readReleases = createReleaseReader({ files: cache, ...(fetchFn ? { fetch: fetchFn } : {}) });
  const readReady = createReady({ files: cache, readReleases, ...(fetchFn ? { fetch: fetchFn } : {}) });

  const fetchOnce = (force: boolean) => {
    pending ??= Promise.all([
      readCatalog({ files: cache, cacheDir: CACHE_DIR, ...(githubToken ? { fetch: withGithubToken(fetch, githubToken) } : {}) }),
      readFirstParty({ files: cache, readReleases, ...(fetchFn ? { fetch: fetchFn } : {}) }, { force })
        .then(async (firstParty) => ({ firstParty, ready: await readReady(force, firstParty.registry) })),
    ])
      .then(([catalog, { firstParty, ready }]) => assembleLatest(catalog, firstParty, ready, Date.now()))
      .finally(() => { pending = undefined; });
    return pending;
  };

  const activeAp = async () => readRuntime(await engineDir()).then((runtime) => runtime.apVersion, () => undefined);

  const read = async (refresh: boolean): Promise<CatalogView> => {
    if (!latest || refresh || pending || (latest.limited && latest.limited.limitedUntil <= Date.now())) latest = await fetchOnce(refresh);
    const entries = fitEntries(latest.entries.filter((e) => e.source !== 'official'), await activeAp());
    return viewOf(latest, entries);
  };

  const official = async (): Promise<CatalogEntry[]> => withListedGuides(await officialEntries(await engineDir()), latest?.entries ?? []);

  const root = trustRoot ?? (() => trustRootOf(cache));

  const indexEntry = async (apworld: string) => {
    await read(false);
    const entry = latest?.entries.find((e) => e.apworld === apworld && e.source !== 'official');
    if (!entry || !latest) throw new Error(`${apworld} is not in the index`);
    return { entry, latest };
  };

  const { chosen, versions } = createReleasePort({ cache, readReleases, activeAp, indexEntry, ...(fetchFn ? { fetch: fetchFn } : {}) });

  const install = async (request: InstallRequest): Promise<InstalledGame> => {
    const base = { engineDir: await engineDir(), files };
    if (request.kind === 'official') return installOfficial({ ...base, apworld: request.apworld });
    const consent = consentOf(request);
    if (request.kind === 'file') {
      return withTempFile(request.fileName, request.bytes, (path) => installFromFile({ ...base, path, ...consent }));
    }
    const { entry, latest: current } = await indexEntry(request.apworld);
    assertRepoAccepted(entry, request.acceptRepoId, entry.discovered ? await readInstalled(files, entry.apworld) : null);
    return raiseLatest(latest, await installWorld({
      ...base, ...(await chosen(request, entry, current)), trust: { clients: current.firstParty.clients, root },
      ...consent, ...(fetchFn ? { fetch: fetchFn } : {}),
    }));
  };

  const packages = async (request: InstallRequest): Promise<PackagePreview> => {
    if (request.kind === 'official') return { sha256: '', packages: [] };
    if (request.kind === 'file') return withTempFile(request.fileName, request.bytes, async (path) => previewFilePackages(await engineDir(), path, wheelIdsOf(request.wheels)));
    const { entry: listed, latest: current } = await indexEntry(request.apworld);
    const { entry, version } = await chosen(request, listed, current);
    return previewWorldPackages({
      engineDir: await engineDir(), entry, version, wheels: wheelIdsOf(request.wheels), ...(fetchFn ? { fetch: fetchFn } : {}),
    });
  };

  const remove = async (apworld: string) => removeWorld({ engineDir: await engineDir(), files, apworld });

  const { enrich } = createEnricher({
    cache, engineDir, entryOf: createEnrichEntry(engineDir, () => latest?.entries ?? []), ...(fetchFn ? { fetch: fetchFn } : {}),
  });

  const sources = createSourceService({ engineDir, worldOf: createWorldInfo(indexEntry, enrich), run: build, sandbox: buildSandbox, tools, log, githubToken, ...(givenFetch ? { fetch: givenFetch } : {}) });

  return { enrich, install, official, packages, read, remove, sources, versions };
};

export { createCatalogService };
