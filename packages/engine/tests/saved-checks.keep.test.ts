/* @layer tests @kind test */
import { expect, test } from 'vitest';
import { savedChecksOf } from '../src/saved-checks/saved-checks-of';

test('the checks of a save are read from the marked line only', { tags: ['critical'] }, () => {
  const lines = ['UserWarning: _speedups not available.', '@checks [{"team":0,"slot":1,"ids":[4,9]},{"slot":2}]'];
  expect(savedChecksOf(lines)).toEqual([{ team: 0, slot: 1, ids: [4, 9] }]);
  expect(savedChecksOf(['Traceback'])).toBeUndefined();
});
