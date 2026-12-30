/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { mayReachAdmin } from '../../src/listener/admin/may-reach-admin';

describe('I-274 admin on a home network listener', { tags: ['critical'] }, () => {
  test('refuses TLS from another address and keeps this computer', () => {
    expect(mayReachAdmin({ address: '192.168.1.40', secure: true }, true)).toBe(false);
    expect(mayReachAdmin({ address: '127.0.0.1', secure: true }, true)).toBe(true);
    expect(mayReachAdmin({ address: '192.168.1.40', secure: true }, false)).toBe(true);
    expect(mayReachAdmin({ address: '192.168.1.40', secure: false }, false)).toBe(false);
  });
});
