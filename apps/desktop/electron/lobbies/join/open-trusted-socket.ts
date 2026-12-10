/* @layer electron-main @kind logic */
import type { Socket } from 'node:net';
import type { ServerTarget } from '@drizztdourden08/archipelia-lobby-protocol';
import { CERTIFICATE_PROBLEMS, openSocket, probeCertificate } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { KnownLobbies } from '../lobbies.type';
import { CERTIFICATE_CHANGED, UNTRUSTED_CERTIFICATE } from './join.constants';

const isObject = (error: unknown): error is Record<string, unknown> => typeof error === 'object' && error !== null;

const isCertificateFault = (error: unknown) => isObject(error) && typeof error.code === 'string' && CERTIFICATE_PROBLEMS.includes(error.code);

const openTrustedSocket = async (target: ServerTarget, pins?: KnownLobbies): Promise<Socket> => {
  const pin = target.secure ? await pins?.find(target) : undefined;
  try {
    return await openSocket(target, pin);
  } catch (error) {
    if (pin !== undefined) throw isObject(error) && 'sha256' in error ? new Error(CERTIFICATE_CHANGED, { cause: error }) : error;
    if (!target.secure || !isCertificateFault(error)) throw error;
    const sha256 = await probeCertificate(target);
    throw Object.assign(new Error(UNTRUSTED_CERTIFICATE), { untrusted: { kind: 'untrusted-certificate', host: target.host, port: target.port, sha256 } });
  }
};

export { openTrustedSocket };
