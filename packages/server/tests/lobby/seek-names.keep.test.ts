/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { startSeek } from './seek-kit';

describe('I-266 unique names in a seek lobby', { tags: ['critical'] }, () => {
  test('a join with a name already in use, in any case, is refused', async () => {
    const { join, enter, stop } = await startSeek(['Ann']);
    expect(await join('ANN').next('error')).toMatchObject({ code: 'name-taken', fatal: true });
    expect(await join('host').next('error')).toMatchObject({ code: 'name-taken' });
    const bob = await enter('Bob');
    expect(typeof bob.id).toBe('string');
    await stop();
  });
});
