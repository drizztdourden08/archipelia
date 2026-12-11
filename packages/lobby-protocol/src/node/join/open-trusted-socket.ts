/* @layer protocol @kind logic */
import type { Socket } from 'node:net';
import type { ServerTarget } from '../../admin/admin.type';
import { CERTIFICATE_PROBLEMS } from '../admin/admin.constants';
import { openSocket } from '../admin/open-socket';
import { probeCertificate } from '../admin/probe-certificate';
import { CERTIFICATE_CHANGED, UNTRUSTED_CERTIFICATE } from './join.constants';
import type { KnownHosts } from './join.type';

const isObject = (error: unknown): error is Record<string, unknown> => typeof error === 'object' && error !== null;

const isCertificateFault = (error: unknown) => isObject(error) && typeof error.code === 'string' && CERTIFICATE_PROBLEMS.includes(error.code);

const openTrustedSocket = async (target: ServerTarget, pins?: KnownHosts): Promise<Socket> => {
  const pin = target.secure ? await pins?.find(target) : undefined;
  try {
    return await openSocket(target, pin);
  } catch (error) {
    if (pin !== undefined) {
      if (!isObject(error) || typeof error.sha256 !== 'string') throw error;
      const changed = { kind: 'changed-certificate', host: target.host, port: target.port, sha256: error.sha256 };
      throw Object.assign(new Error(CERTIFICATE_CHANGED, { cause: error }), { changed });
    }
    if (!target.secure || !isCertificateFault(error)) throw error;
    const sha256 = await probeCertificate(target);
    throw Object.assign(new Error(UNTRUSTED_CERTIFICATE), { untrusted: { kind: 'untrusted-certificate', host: target.host, port: target.port, sha256 } });
  }
};

export { openTrustedSocket };
