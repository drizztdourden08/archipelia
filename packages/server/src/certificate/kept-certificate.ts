/* @layer core @kind logic */
import { createPrivateKey, X509Certificate } from 'node:crypto';
import { chmod } from 'node:fs/promises';
import type { DataFiles } from '@archipelia/model';
import { OWNER_ONLY } from '../listener/admin/admin.constants';
import { CERT_RENEW_DAYS, DAY_MS } from './certificate.constants';
import type { CertificateSlot, MadeCertificate } from './certificate.type';
import { makeCertificate } from './make-certificate';
import { writeOwnerOnly } from './write-owner-only';

const stillGood = async (files: DataFiles, { keyFile, certFile }: CertificateSlot, now: number): Promise<MadeCertificate | null> => {
  const [key, cert] = await Promise.all([files.readText(keyFile), files.readText(certFile)]);
  if (!key || !cert) return null;
  try {
    const parsed = new X509Certificate(cert);
    const lasts = new Date(parsed.validTo).getTime() - now > CERT_RENEW_DAYS * DAY_MS;
    return lasts && parsed.checkPrivateKey(createPrivateKey(key)) ? { key, cert } : null;
  } catch {
    return null;
  }
};

const keptCertificate = async (files: DataFiles, slot: CertificateSlot, now = Date.now()): Promise<MadeCertificate> => {
  const kept = await stillGood(files, slot, now);
  if (kept) return kept;
  const made = await makeCertificate(slot.names(), slot.validDays, now);
  await writeOwnerOnly(files.path(slot.keyFile), made.key);
  await files.writeText(slot.certFile, made.cert);
  await chmod(files.path(slot.certFile), OWNER_ONLY).catch(() => undefined);
  return made;
};

export { keptCertificate };
