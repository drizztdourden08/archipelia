/* @layer protocol @kind types */
import type { Failure } from '../protocol/protocol.type';
import type { ACCESS_MODES } from './access.constants';

type AccessMode = (typeof ACCESS_MODES)[number];

type AccessSettings = { mode: AccessMode; password?: string; allow: string[]; deny: string[] };

type AccessRequest = { address: string; password?: string };

type AccessDecision = { ok: true } | { ok: false; failure: Failure };

export type { AccessDecision, AccessMode, AccessRequest, AccessSettings };
