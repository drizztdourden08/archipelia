/* @layer server @kind types */
type TlsIdentity = { key: string; cert: string; fingerprint: string; source: 'configured' | 'generated' };

export type { TlsIdentity };
