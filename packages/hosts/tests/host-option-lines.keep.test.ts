/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { hostOptionLines } from '../src/local/host-option-lines';

describe('K4 I-179 hostOptionLines', { tags: ['critical'] }, () => {
  test('a dotted option becomes nested yaml with a quoted value', () => {
    expect(hostOptionLines({ 'ootrr_options.ootrr_exe': 'C:\\data\\ootrr.exe' })).toEqual(['ootrr_options:', '  ootrr_exe: "C:\\\\data\\\\ootrr.exe"']);
  });

  test('options that share a group sit under one key', () => {
    expect(hostOptionLines({ 'a.b': '1', 'a.c': '2', d: '3' })).toEqual(['a:', '  b: "1"', '  c: "2"', 'd: "3"']);
  });

  test('no options write nothing', () => {
    expect(hostOptionLines({})).toEqual([]);
  });
});
