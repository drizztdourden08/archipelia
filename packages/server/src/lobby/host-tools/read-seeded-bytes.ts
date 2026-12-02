/* @layer core @kind logic */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { HostToolAsset } from '@archipelia/trust';

const fileNameOf = (url: string): string | null => {
  const name = decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '');
  return name === '' || name === '..' || name.includes('/') || name.includes('\\') ? null : name;
};

const readSeededBytes = async (dir: string | undefined, asset: HostToolAsset, log: (message: string) => void): Promise<Uint8Array | null> => {
  const name = dir ? fileNameOf(asset.url) : null;
  if (!dir || !name) return null;
  try {
    const bytes = new Uint8Array(await readFile(join(dir, name)));
    log(`host tool seeded archive: ${join(dir, name)}`);
    return bytes;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw new Error(`the archive ${name} in the host tools folder could not be read`, { cause: error });
  }
};

export { readSeededBytes };
