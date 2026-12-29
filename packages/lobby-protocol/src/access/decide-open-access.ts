/* @layer protocol @kind logic */
import { LOOPBACK_RANGES } from './access.constants';
import type { AccessDecision, AccessRequest, AccessSettings } from './access.type';
import { addressMatches } from './address-matches';
import { parseAddress } from './parse-address';

const refuse = (code: 'open-refused' | 'password-needed' | 'password-wrong', message: string): AccessDecision => ({
  ok: false,
  failure: { code, message },
});

const decidePassword = (settings: AccessSettings, request: AccessRequest): AccessDecision => {
  if (request.password === undefined || request.password === '') {
    return refuse('password-needed', 'This server asks a password to open a lobby.');
  }
  if (settings.password === undefined || settings.password === '' || request.password !== settings.password) {
    return refuse('password-wrong', 'The password is wrong.');
  }
  return { ok: true };
};

const decideOpenAccess = (settings: AccessSettings, request: AccessRequest): AccessDecision => {
  const address = parseAddress(request.address);
  const closed = refuse('open-refused', 'This server does not open lobbies for this client.');
  if (address === null) return closed;
  if (settings.deny.some((entry) => addressMatches(address, entry))) return closed;
  if (settings.allow.some((entry) => addressMatches(address, entry))) return { ok: true };
  switch (settings.mode) {
    case 'anybody':
      return { ok: true };
    case 'password':
      return decidePassword(settings, request);
    case 'local':
      return LOOPBACK_RANGES.some((range) => addressMatches(address, range)) ? { ok: true } : closed;
    case 'closed':
      return closed;
  }
};

export { decideOpenAccess };
