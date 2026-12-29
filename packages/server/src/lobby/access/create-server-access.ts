/* @layer core @kind logic */
import type { AccessDecision } from '@drizztdourden08/archipelia-lobby-protocol';
import { decideOpenAccess } from '@drizztdourden08/archipelia-lobby-protocol';
import type { AccessPatch, AccessStore, AccessView, AddressSource, StoredAccess } from './access.type';
import { hashPassword } from './hash-password';
import { isAddressEntry } from './is-address-entry';
import { passwordMatches } from './password-matches';

const viewOf = ({ mode, allow, deny, password }: StoredAccess): AccessView => ({ mode, allow, deny, passwordSet: password !== undefined });

const checkEntries = (entries: string[]): string[] => {
  const bad = entries.find((entry) => !isAddressEntry(entry));
  if (bad !== undefined) throw new Error(`${bad} is not an address or an address range`);
  return entries;
};

const createServerAccess = (store: AccessStore, ownAddresses: AddressSource) => {
  const set = async ({ mode, allow, deny, password }: AccessPatch): Promise<AccessView> => {
    const current = await store.read();
    const next: StoredAccess = {
      ...current,
      ...(mode ? { mode } : {}),
      ...(allow ? { allow: checkEntries(allow) } : {}),
      ...(deny ? { deny: checkEntries(deny) } : {}),
      ...(password ? { password: await hashPassword(password) } : {}),
    };
    if (next.mode === 'password' && !next.password) throw new Error('set a password before asking one');
    await store.write(next);
    return viewOf(next);
  };

  const decide = async (address: string, password: string | undefined): Promise<AccessDecision> => {
    const { password: stored, ...rules } = await store.read();
    const matches = rules.mode === 'password' && stored !== undefined && password !== undefined && (await passwordMatches(password, stored));
    const allow = rules.mode === 'local' ? [...rules.allow, ...ownAddresses()] : rules.allow;
    return decideOpenAccess({ ...rules, allow, ...(matches ? { password } : {}) }, { address, ...(password === undefined ? {} : { password }) });
  };

  return { get: async () => viewOf(await store.read()), set, decide };
};

export { createServerAccess };
