/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { AccessSettings } from '../src';
import { DEFAULT_ACCESS_SETTINGS, decideOpenAccess } from '../src';

const codeOf = (settings: AccessSettings, address: string, password?: string) => {
  const decision = decideOpenAccess(settings, { address, password });
  return decision.ok ? 'ok' : decision.failure.code;
};

describe('who may open a lobby', { tags: ['critical'] }, () => {
  test('the default is this computer, which lets only loopback addresses open', () => {
    expect(DEFAULT_ACCESS_SETTINGS.mode).toBe('local');
    expect(codeOf(DEFAULT_ACCESS_SETTINGS, '127.0.0.1')).toBe('ok');
    expect(codeOf(DEFAULT_ACCESS_SETTINGS, '::1')).toBe('ok');
    expect(codeOf(DEFAULT_ACCESS_SETTINGS, '192.168.1.5')).toBe('open-refused');
  });

  test('a closed server opens for its allow list, by address or CIDR range', () => {
    const settings: AccessSettings = { mode: 'closed', allow: ['192.168.1.0/24', 'fd00::/8'], deny: [] };
    expect(codeOf(settings, '192.168.1.40')).toBe('ok');
    expect(codeOf(settings, '::ffff:192.168.1.40')).toBe('ok');
    expect(codeOf(settings, 'fd12:3456::1')).toBe('ok');
    expect(codeOf(settings, '192.168.2.40')).toBe('open-refused');
  });

  test('anybody opens unless denied, and the deny list wins over the allow list', () => {
    const settings: AccessSettings = { mode: 'anybody', allow: ['10.0.0.5'], deny: ['10.0.0.0/8'] };
    expect(codeOf(settings, '203.0.113.9')).toBe('ok');
    expect(codeOf(settings, '10.0.0.5')).toBe('open-refused');
  });

  test('a password server asks the password and refuses a wrong one', () => {
    const settings: AccessSettings = { mode: 'password', password: 'swordfish', allow: [], deny: [] };
    expect(codeOf(settings, '203.0.113.9')).toBe('password-needed');
    expect(codeOf(settings, '203.0.113.9', 'trout')).toBe('password-wrong');
    expect(codeOf(settings, '203.0.113.9', 'swordfish')).toBe('ok');
  });

  test('an address that does not parse is refused', () => {
    const settings: AccessSettings = { mode: 'anybody', allow: [], deny: [] };
    expect(codeOf(settings, 'not-an-address')).toBe('open-refused');
    expect(codeOf(settings, '1.2.3.256')).toBe('open-refused');
  });
});
