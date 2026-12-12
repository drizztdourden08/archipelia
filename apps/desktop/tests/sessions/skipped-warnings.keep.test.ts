/* @layer tests @kind test */
import { afterEach, describe, expect, test } from 'vitest';
import { canSkipWarning, resetSkippedWarnings, skipWarning, warningSkipped } from '../../src/views/SessionDashboard/behavior/skipped-warnings';

describe('K1 skipped warnings', { tags: ['critical'] }, () => {
  afterEach(resetSkippedWarnings);

  test('skipping one warning type leaves the others asking', () => {
    skipWarning('send_location');
    expect(warningSkipped('send_location')).toBe(true);
    expect(warningSkipped('other_command')).toBe(false);
  });

  test('release, collect and shut down always ask', () => {
    ['release', 'collect', 'exit'].forEach((id) => {
      skipWarning(id);
      expect(canSkipWarning(id)).toBe(false);
      expect(warningSkipped(id)).toBe(false);
    });
  });

  test('a reset forgets every choice, as a restart does', () => {
    skipWarning('send_location');
    resetSkippedWarnings();
    expect(warningSkipped('send_location')).toBe(false);
  });
});
