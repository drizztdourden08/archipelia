/* @layer core @kind logic */
import { chmod } from 'node:fs/promises';
import type { HostTool, HostToolAsset } from '@archipelia/trust';
import { checkToolBytes } from './check-tool-bytes';
import { UNPACKED_DIR } from './host-tools.constants';
import type { ArchiveKind, HostToolDeps, UnpackedFile } from './host-tools.type';
import { obtainToolBytes } from './obtain-tool-bytes';
import { safeEntryName } from './safe-entry-name';
import { unpackArchive } from './unpack-archive';

const archiveKindOf = (url: string): ArchiveKind => (url.endsWith('.zip') ? 'zip' : 'tar.gz');

const namesFor = (exe: string, platform: string): string[] => {
  const wanted = exe.toLowerCase();
  return platform !== 'win32' && wanted.endsWith('.exe') ? [wanted, wanted.slice(0, -4)] : [wanted];
};

const exeOf = (files: UnpackedFile[], exe: string, platform: string): string => {
  for (const wanted of namesFor(exe, platform)) {
    const found = files.filter((file) => file.name.split('/').pop()?.toLowerCase() === wanted).sort((a, b) => a.name.length - b.name.length)[0];
    if (found) return found.name;
  }
  throw new Error(`the archive holds no ${exe}`);
};

const installHostTool = async (deps: HostToolDeps, tool: HostTool, asset: HostToolAsset, base: string): Promise<string> => {
  const { files, platform } = deps;
  const bytes = await obtainToolBytes(deps, asset);
  checkToolBytes(bytes, asset);
  deps.log(`host tool ${tool.id} ${tool.version}: checked ${asset.size} bytes, sha256 ok`);
  const unpacked = unpackArchive(archiveKindOf(asset.url), bytes).flatMap((file) => {
    const name = safeEntryName(file.name);
    return name ? [{ name, bytes: file.bytes }] : [];
  });
  const exePath = exeOf(unpacked, tool.exe, platform);
  await files.remove(base);
  for (const file of unpacked) await files.writeBytes(`${base}/${UNPACKED_DIR}/${file.name}`, file.bytes);
  if (platform !== 'win32') await chmod(files.path(`${base}/${UNPACKED_DIR}/${exePath}`), 0o755);
  deps.log(`host tool ${tool.id} ${tool.version}: unpacked to ${files.path(`${base}/${UNPACKED_DIR}`)}`);
  return `${UNPACKED_DIR}/${exePath}`;
};

export { installHostTool };
