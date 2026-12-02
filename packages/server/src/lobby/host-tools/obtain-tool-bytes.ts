/* @layer core @kind logic */
import type { HostToolAsset } from '@archipelia/trust';
import { HOST_TOOLS_DIR_ENV } from '../../offline';
import type { HostToolDeps } from './host-tools.type';
import { readSeededBytes } from './read-seeded-bytes';

const obtainToolBytes = async ({ fetchBytes, offline, seedDir, log }: HostToolDeps, asset: HostToolAsset): Promise<Uint8Array> => {
  const seeded = await readSeededBytes(seedDir, asset, log);
  if (seeded) return seeded;
  if (offline) throw new Error(`offline and not cached (set ${HOST_TOOLS_DIR_ENV})`);
  log(`host tool download: ${asset.url}`);
  return fetchBytes(asset.url);
};

export { obtainToolBytes };
