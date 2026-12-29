/* @layer core @kind types */
import type { AccessMode } from '@drizztdourden08/archipelia-lobby-protocol';
import type { createServerAccess } from './create-server-access';

type PasswordHash = { salt: string; hash: string };

type StoredAccess = { mode: AccessMode; allow: string[]; deny: string[]; password?: PasswordHash };

type AccessStore = { read: () => Promise<StoredAccess>; write: (access: StoredAccess) => Promise<void> };

type AccessView = { mode: AccessMode; allow: string[]; deny: string[]; passwordSet: boolean };

type AccessPatch = { mode?: AccessMode; allow?: string[]; deny?: string[]; password?: string };

type AddressSource = () => string[];

type ServerAccess = ReturnType<typeof createServerAccess>;

export type { AccessPatch, AccessStore, AccessView, AddressSource, PasswordHash, ServerAccess, StoredAccess };
