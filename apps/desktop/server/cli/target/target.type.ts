/* @layer server @kind types */
type AdminTarget = { url: string; pin?: string; token: string; label: string; local: boolean };

type RawConnectionError = Error & { code?: string; sha256?: string };

export type { AdminTarget, RawConnectionError };
