/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { findExe } from '../../src/lobby/host-tools/find-exe';

const files = (...names: string[]) => names.map((name) => ({ name, bytes: new Uint8Array() }));

describe('K4 I-199 a host tool binary is found by its registry name', { tags: ['critical'] }, () => {
  test('off Windows a name with .exe finds the binary without .exe', () => {
    expect(findExe(files('ootrr-linux/ootrr', 'ootrr-linux/readme.txt'), 'ootrr.exe', 'linux')).toBe('ootrr-linux/ootrr');
  });

  test('the exact name wins, and Windows never drops .exe', () => {
    expect(findExe(files('a/ootrr', 'b/ootrr.exe'), 'ootrr.exe', 'linux')).toBe('b/ootrr.exe');
    expect(() => findExe(files('a/ootrr'), 'ootrr.exe', 'win32')).toThrow('the archive holds no ootrr.exe');
  });
});
