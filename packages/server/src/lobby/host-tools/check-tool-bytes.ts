/* @layer core @kind logic */
import { sha256Hex } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { HostToolAsset } from '@archipelia/trust';

const checkToolBytes = (bytes: Uint8Array, { size, sha256 }: HostToolAsset): void => {
  if (bytes.length !== size) throw new Error(`the download is ${bytes.length} bytes, the registry says ${size}`);
  if (sha256Hex(bytes) !== sha256) throw new Error('the download does not match the registry SHA-256');
};

export { checkToolBytes };
