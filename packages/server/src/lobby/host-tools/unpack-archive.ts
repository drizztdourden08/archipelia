/* @layer core @kind logic */
import { gunzipSync } from 'node:zlib';
import { ZIP_LIMITS, unzipCapped } from '@archipelia/model/zip';
import { UNPACKED_MAX_BYTES } from './host-tools.constants';
import type { ArchiveKind, UnpackedFile } from './host-tools.type';
import { readTar } from './read-tar';

const unpackArchive = (kind: ArchiveKind, bytes: Uint8Array): UnpackedFile[] => {
  if (kind === 'tar.gz') return readTar(gunzipSync(bytes, { maxOutputLength: UNPACKED_MAX_BYTES }));
  const { files } = unzipCapped(bytes, ZIP_LIMITS, (entry) => !entry.name.endsWith('/'));
  return Object.entries(files).map(([name, content]) => ({ name, bytes: content }));
};

export { unpackArchive };
