/* @layer core @kind logic */
import type { UnpackedFile } from './host-tools.type';

const namesFor = (exe: string, platform: string): string[] => {
  const wanted = exe.toLowerCase();
  return platform !== 'win32' && wanted.endsWith('.exe') ? [wanted, wanted.slice(0, -4)] : [wanted];
};

const findExe = (files: UnpackedFile[], exe: string, platform: string): string => {
  for (const wanted of namesFor(exe, platform)) {
    const found = files.filter((file) => file.name.split('/').pop()?.toLowerCase() === wanted).sort((a, b) => a.name.length - b.name.length)[0];
    if (found) return found.name;
  }
  throw new Error(`the archive holds no ${exe}`);
};

export { findExe };
