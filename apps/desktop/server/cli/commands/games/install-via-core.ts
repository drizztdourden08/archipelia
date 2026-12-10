/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import type { InstallRequest } from '@archipelia/catalog';
import type { Core } from '@archipelia/server';
import type { CommandContext } from '../../cli.type';
import { catalogKindOf } from './catalog-kind-of';
import { gameRowOf } from './game-row-of';
import type { GameRow, InstallSource } from './games.type';
import { printPackages } from './print-packages';

const requestOf = async (core: Core, source: InstallSource, version: string): Promise<InstallRequest> => {
  if (source.kind === 'file') return { kind: 'file', fileName: basename(source.path), bytes: await readFile(source.path) };
  const kind = catalogKindOf((await core.catalog.read(false)).entries, source.id);
  return kind === 'official' ? { kind, apworld: source.id } : { kind, apworld: source.id, version };
};

const installViaCore = async (core: Core, context: CommandContext, source: InstallSource): Promise<GameRow | null> => {
  const request = await requestOf(core, source, context.flags.version ?? '');
  if (request.kind === 'official') return gameRowOf(await core.catalog.install(request));
  const preview = await core.catalog.packages(request);
  const needed = preview.packages.length > 0 || (preview.sources?.length ?? 0) > 0;
  if (needed && context.flags.yes === undefined) {
    printPackages(context, source.kind === 'id' ? source.id : basename(source.path), preview.packages);
    return null;
  }
  const consent = { sha256: preview.sha256, packages: preview.packages.map((entry) => entry.pin), ...(preview.sources ? { sources: preview.sources } : {}) };
  return gameRowOf(await core.catalog.install(needed ? { ...request, acceptPackages: consent } : request));
};

export { installViaCore };
