/* @layer core @kind logic */
import { X509Certificate } from 'node:crypto';
import { chmod } from 'node:fs/promises';
import type { DataFiles } from '@archipelia/model';
import { OWNER_ONLY } from '../listener/admin/admin.constants';
import { CERT_RENEW_DAYS, DAY_MS } from './certificate.constants';
import type { CertificateSlot, MadeCertificate } from './certificate.type';
import { makeCertificate } from './make-certificate';

const stillGood = async (files: DataFiles, { keyFile, certFile }: CertificateSlot, now: number): Promise<MadeCertificate | null> => {
  const [key, cert] = await Promise.all([files.readText(keyFile), files.readText(certFile)]);
  if (!key || !cert) return null;
  try {
    const expires = new Date(new X509Certificate(cert).validTo).getTime();
    return expires - now > CERT_RENEW_DAYS * DAY_MS ? { key, cert } : null;
  } catch {
    return null;
  }
};

const keptCertificate = async (files: DataFiles, slot: CertificateSlot, now = Date.now()): Promise<MadeCertificate> => {
  const kept = await stillGood(files, slot, now);
  if (kept) return kept;
  const made = await makeCertificate(slot.names(), slot.validDays, now);
  await files.writeText(slot.keyFile, made.key);
  await files.writeText(slot.certFile, made.cert);
  await chmod(files.path(slot.keyFile), OWNER_ONLY).catch(() => undefined);
  await chmod(files.path(slot.certFile), OWNER_ONLY).catch(() => undefined);
  return made;
};

export { keptCertificate };
