/* @layer protocol @kind logic */
import { normalizeLobbyCode } from '../lobby/normalize-lobby-code';
import { SCHEME } from './admin.constants';

const parseInvite = (value: string): { address: string; code: string } | null => {
  const text = value.trim();
  if (!SCHEME.test(text)) return null;
  try {
    const url = new URL(text);
    const written = url.searchParams.get('code') ?? url.pathname.split('/').filter((part) => part !== '').at(-1) ?? url.hash.slice(1);
    const code = normalizeLobbyCode(written);
    return code ? { address: `${url.protocol}//${url.host}`, code } : null;
  } catch {
    return null;
  }
};

export { parseInvite };
