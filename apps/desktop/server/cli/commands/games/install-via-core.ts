/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import type { InstallRequest } from '@archipelia/catalog';
import type { Core } from '@archipelia/server';
import type { CommandContext } from '../../cli.type';
import { catalogEntryOf } from './catalog-entry-of';
import { consentOf } from './consent-of';
import { coreEntriesOf } from './core-entries-of';
import { gameRowOf } from './game-row-of';
import type { GameRow, InstallSource } from './games.type';
import { printPackages } from './print-packages';

const requestOf = async (core: Core, source: InstallSource, version: string): Promise<InstallRequest> => {
  if (source.kind === 'file') return { kind: 'file', fileName: basename(source.path), bytes: await readFile(source.path) };
  const { kind, apworld } = catalogEntryOf(await coreEntriesOf(core, false), source.id);
  return kind === 'official' ? { kind, apworld } : { kind, apworld, version };
};

const sourceName = (source: InstallSource): string => (source.kind === 'id' ? source.id : basename(source.path));

const installViaCore = async (core: Core, context: CommandContext, source: InstallSource): Promise<GameRow | null> => {
  const request = await requestOf(core, source, context.flags.version ?? '');
  if (request.kind === 'official') return gameRowOf(await core.catalog.install(request));
  const preview = await core.catalog.packages(request);
  const needed = preview.packages.length > 0 || (preview.sources?.length ?? 0) > 0;
  if (!needed) return gameRowOf(await core.catalog.install(request));
  if (context.flags.yes === undefined) {
    printPackages(context, sourceName(source), preview.packages);
    return null;
  }
  return gameRowOf(await core.catalog.install({ ...request, acceptPackages: consentOf(preview) }));
};

export { installViaCore };
