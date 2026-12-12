/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { spliceText } from '../src/compounds/CommandConsole/behavior/splice-text';

describe('K1 spliceText', { tags: ['critical'] }, () => {
  test('puts pasted lines at the caret and keeps plain line breaks', () => {
    expect(spliceText('/a  /z', 3, 3, '/b\r\n/c')).toBe('/a /b\n/c /z');
  });

  test('replaces the selection', () => {
    expect(spliceText('abcd', 1, 3, '\n')).toBe('a\nd');
  });
});
