/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import type { DataFiles } from '@archipelia/model';
import { keptCertificate } from '@archipelia/server/node';
import type { ServerConfig } from '../config/server-config.type';
import { fingerprintOf } from './fingerprint-of';
import { subjectNames } from './subject-names';
import { CERT_VALID_DAYS, TLS_CERT_FILE, TLS_KEY_FILE } from './tls.constants';
import type { TlsIdentity } from './tls-identity.type';

const generated = async (files: DataFiles, now: number): Promise<TlsIdentity> => {
  const made = await keptCertificate(files, { keyFile: TLS_KEY_FILE, certFile: TLS_CERT_FILE, validDays: CERT_VALID_DAYS, names: subjectNames }, now);
  return { ...made, fingerprint: fingerprintOf(made.cert), source: 'generated' };
};

const resolveTls = async (tls: ServerConfig['tls'], files: DataFiles, now = Date.now()): Promise<TlsIdentity | null> => {
  if (tls.key !== '' || tls.cert !== '') {
    if (tls.key === '' || tls.cert === '') throw new Error('tls.key and tls.cert are set together: one of them is missing');
    const [key, cert] = await Promise.all([readFile(tls.key, 'utf8'), readFile(tls.cert, 'utf8')]);
    return { key, cert, fingerprint: fingerprintOf(cert), source: 'configured' };
  }
  return tls.selfSigned ? generated(files, now) : null;
};

export { resolveTls };
