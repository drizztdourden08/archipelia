/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import { jobProgress } from '../../progress/job-progress';
import { uploadFile } from '../../transfer/upload-file';
import { INSTALL_TIMEOUT_MS } from '../engine.constants';
import { catalogKindOf } from './catalog-kind-of';
import type { GameRow, InstallSource, PackageListing, SearchResult } from './games.type';
import { printPackages } from './print-packages';

type Wanted = Record<string, unknown>;

const wantedOf = async (client: AdminClient, source: InstallSource, version: string): Promise<Wanted> => {
  if (source.kind === 'file') return { kind: 'file', uploadId: await uploadFile(client, source.path) };
  const found = (await client.call('game.search', { text: source.id })) as SearchResult;
  const kind = catalogKindOf(found.entries, source.id);
  return kind === 'official' ? { kind, apworld: source.id } : { kind, apworld: source.id, version };
};

const needsConsent = async (client: AdminClient, context: CommandContext, wanted: Wanted): Promise<boolean> => {
  if (wanted.kind !== 'index' || context.flags.yes !== undefined) return false;
  const { packages } = (await client.call('game.packages', wanted)) as PackageListing;
  if (packages.length === 0) return false;
  printPackages(context, String(wanted.apworld), packages);
  return true;
};

const installViaAdmin = async (client: AdminClient, context: CommandContext, source: InstallSource): Promise<GameRow | null> => {
  const progress = jobProgress(client, context);
  try {
    const wanted = await wantedOf(client, source, context.flags.version ?? '');
    if (await needsConsent(client, context, wanted)) return null;
    const accept = context.flags.yes !== undefined;
    return (await client.call('game.install', { ...wanted, acceptPackages: accept }, { timeoutMs: INSTALL_TIMEOUT_MS })) as GameRow;
  } finally {
    progress.stop();
  }
};

export { installViaAdmin };
